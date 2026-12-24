<?php
declare(strict_types=1);
session_start();
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/config.php';

function respond(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'message' => 'Method not allowed.']);
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) respond(400, ['success' => false, 'message' => 'Invalid request data.']);

$name = trim((string)($data['customer_name'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$address = trim((string)($data['address'] ?? ''));
$cart = $data['cart'] ?? [];

if ($name === '' || mb_strlen($name) > 120 || $phone === '' || mb_strlen($phone) > 25 || $address === '' || mb_strlen($address) > 1000) {
    respond(422, ['success' => false, 'message' => 'Please enter valid name, phone, and delivery address.']);
}
if (!is_array($cart) || count($cart) < 1 || count($cart) > 50) {
    respond(422, ['success' => false, 'message' => 'Your cart is empty or contains too many items.']);
}

$ids = [];
$quantities = [];
foreach ($cart as $item) {
    $id = filter_var($item['id'] ?? null, FILTER_VALIDATE_INT);
    $qty = filter_var($item['quantity'] ?? null, FILTER_VALIDATE_INT);
    if (!$id || !$qty || $qty < 1 || $qty > 20) respond(422, ['success' => false, 'message' => 'Invalid cart item or quantity.']);
    $ids[] = $id;
    $quantities[$id] = ($quantities[$id] ?? 0) + $qty;
}
if (count($quantities) !== count($ids)) {
    // Duplicate IDs are merged below; no action needed.
}

try {
    $pdo->beginTransaction();
    $placeholders = implode(',', array_fill(0, count($quantities), '?'));
    $stmt = $pdo->prepare("SELECT id, name, price FROM foods WHERE available = 1 AND id IN ($placeholders)");
    $stmt->execute(array_keys($quantities));
    $foods = $stmt->fetchAll();
    if (count($foods) !== count($quantities)) {
        $pdo->rollBack();
        respond(422, ['success' => false, 'message' => 'One or more food items are no longer available. Please refresh the menu.']);
    }

    $total = 0.0;
    foreach ($foods as $food) $total += (float)$food['price'] * $quantities[(int)$food['id']];

    $orderStmt = $pdo->prepare('INSERT INTO orders (customer_name, phone, address, total) VALUES (?, ?, ?, ?)');
    $orderStmt->execute([$name, $phone, $address, number_format($total, 2, '.', '')]);
    $orderId = (int)$pdo->lastInsertId();

    $itemStmt = $pdo->prepare('INSERT INTO order_items (order_id, food_id, food_name, unit_price, quantity, line_total) VALUES (?, ?, ?, ?, ?, ?)');
    foreach ($foods as $food) {
        $qty = $quantities[(int)$food['id']];
        $lineTotal = (float)$food['price'] * $qty;
        $itemStmt->execute([$orderId, $food['id'], $food['name'], $food['price'], $qty, number_format($lineTotal, 2, '.', '')]);
    }

    $pdo->commit();
    respond(201, ['success' => true, 'message' => 'Order placed successfully!', 'order_id' => $orderId, 'total' => number_format($total, 2)]);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    respond(500, ['success' => false, 'message' => 'Could not place the order. Please try again.']);
}
