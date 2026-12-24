<?php
declare(strict_types=1);
session_start();
require __DIR__ . '/config.php';
$stmt = $pdo->query('SELECT id, name, category, description, price, image_url FROM foods WHERE available = 1 ORDER BY category, name');
$foods = $stmt->fetchAll();
$categories = array_values(array_unique(array_column($foods, 'category')));
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Royalfood | Fresh Food, Fast</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
<header class="topbar">
  <a class="brand" href="index.php"><span class="brand-mark">R</span> Royalfood</a>
  <nav><a href="#menu">Menu</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
  <a class="cart-link" href="#cart">Cart <span id="cart-count">0</span></a>
</header>

<main>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">GOOD FOOD, GOOD MOOD</p>
      <h1>Your cravings.<br><span>Your Royal treat.</span></h1>
      <p>From crispy samosas to burgers, noodles and more — order your favourites with Royalfood.</p>
      <a class="primary-btn" href="#menu">Explore Menu</a>
    </div>
    <div class="hero-badge"><span>Fresh</span><strong>&</strong><span>Delicious</span></div>
  </section>

  <section class="section" id="menu">
    <div class="section-heading">
      <div><p class="eyebrow">MADE FOR YOUR CRAVINGS</p><h2>Explore our menu</h2></div>
      <input id="search" class="search" type="search" placeholder="Search food..." aria-label="Search food">
    </div>
    <div class="filters" id="filters">
      <button class="filter active" data-category="All">All items</button>
      <?php foreach ($categories as $category): ?>
        <button class="filter" data-category="<?= htmlspecialchars($category, ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($category, ENT_QUOTES, 'UTF-8') ?></button>
      <?php endforeach; ?>
    </div>
    <div class="food-grid" id="food-grid">
      <?php foreach ($foods as $food): ?>
        <article class="food-card"
          data-name="<?= htmlspecialchars(strtolower($food['name']), ENT_QUOTES, 'UTF-8') ?>"
          data-category="<?= htmlspecialchars($food['category'], ENT_QUOTES, 'UTF-8') ?>">
          <img src="<?= htmlspecialchars($food['image_url'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($food['name'], ENT_QUOTES, 'UTF-8') ?>" loading="lazy">
          <div class="food-info">
            <span class="category"><?= htmlspecialchars($food['category'], ENT_QUOTES, 'UTF-8') ?></span>
            <h3><?= htmlspecialchars($food['name'], ENT_QUOTES, 'UTF-8') ?></h3>
            <p><?= htmlspecialchars($food['description'], ENT_QUOTES, 'UTF-8') ?></p>
            <div class="food-bottom">
              <strong>₹<?= number_format((float)$food['price'], 2) ?></strong>
              <button class="add-btn" data-id="<?= (int)$food['id'] ?>" data-name="<?= htmlspecialchars($food['name'], ENT_QUOTES, 'UTF-8') ?>" data-price="<?= htmlspecialchars((string)$food['price'], ENT_QUOTES, 'UTF-8') ?>">+ Add</button>
            </div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </section>

  <section class="section order-layout" id="cart">
    <div>
      <p class="eyebrow">YOUR SELECTION</p><h2>Your cart</h2>
      <div id="cart-items" class="cart-items"><p class="empty">Your cart is waiting for something tasty.</p></div>
      <div class="total-row"><span>Total</span><strong id="cart-total">₹0.00</strong></div>
    </div>
      <p class="eyebrow">ALMOST THERE</p><h2>Checkout</h2>
      <label for="customer_name">Full name</label>
      <input id="customer_name" name="customer_name" required maxlength="120" autocomplete="name">
      <label for="phone">Phone number</label>
      <input id="phone" name="phone" required maxlength="25" autocomplete="tel" inputmode="tel">
      <label for="address">Delivery address</label>
      <textarea id="address" name="address" required maxlength="1000" rows="3" autocomplete="street-address"></textarea>
      <button class="primary-btn full" type="submit">Place order</button>
      <p id="checkout-message" role="status" class="message"></p>
      <p class="fine-print">Demo checkout only. No online payment is collected.</p>
    </form>
  </section>

  <section class="about" id="about"><h2>Made with love, served with flavour.</h2><p>Royalfood brings your favourite snacks and fast food together in one simple online menu.</p></section>
</main>
<footer id="contact"><strong>Royalfood</strong><span>Fresh cravings, happy moments.</span></footer>
<script src="assets/app.js"></script>
</body>
</html>
