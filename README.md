# Royalfood — PHP + MySQL Backend Starter

This is a starter full-stack version of Royalfood with a food menu, shopping cart, checkout, MySQL order storage, and a simple admin orders page.

## Requirements
- PHP 8+
- MySQL/MariaDB
- XAMPP (recommended for beginners)

## Setup with XAMPP
1. Extract the `royalfood_backend` folder into `C:\xampp\htdocs\`.
2. Start **Apache** and **MySQL** from the XAMPP Control Panel.
3. Open `http://localhost/phpmyadmin`.
4. Import `database.sql` using the Import tab.
5. Check `config.php` and set your MySQL username/password if they differ from the XAMPP defaults.
6. Open `http://localhost/royalfood_backend/`.

## Admin orders
Open `http://localhost/royalfood_backend/admin/orders.php`.

**Important:** This starter's admin page is not protected by login yet. Use it only on your local computer for development. Before publishing online, add admin authentication, HTTPS, CSRF protection, rate limiting, and proper deployment configuration.

## Included features
- Food items from MySQL
- Add/remove items and quantity changes in cart
- Server-side price lookup and total calculation
- Checkout form
- Order and order-item records stored in MySQL
- Basic admin order list and order-status update

## Folder structure
- `index.php` — food menu and cart UI
- `place_order.php` — validates checkout and saves the order
- `config.php` — database connection
- `database.sql` — database and sample food menu
- `admin/orders.php` — view/update orders
- `assets/style.css` — styling
- `assets/app.js` — cart and checkout behavior
