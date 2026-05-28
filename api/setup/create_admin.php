<?php
/**
 * One-time setup: create or update admin user with password admin123
 * Run once: php create_admin.php or open in browser (remove after use)
 */
require_once __DIR__ . '/../config/database.php';

$conn = get_db_connection();
if (!$conn) {
    die('Database connection failed');
}

$email = 'admin@krmfixdesk.com';
$password = 'admin123';
$hash = password_hash($password, PASSWORD_BCRYPT);

$stmt = $conn->prepare('INSERT INTO tenants (id, name, slug) VALUES (1, "Default Tenant", "default") ON DUPLICATE KEY UPDATE name=name');
$stmt->execute();
$stmt->close();

$stmt = $conn->prepare('SELECT id FROM users WHERE tenant_id = 1 AND email = ?');
$stmt->bind_param('s', $email);
$stmt->execute();
$res = $stmt->get_result();
$exists = $res->fetch_assoc();
$stmt->close();

if ($exists) {
    $stmt = $conn->prepare('UPDATE users SET password_hash = ? WHERE tenant_id = 1 AND email = ?');
    $stmt->bind_param('ss', $hash, $email);
    $stmt->execute();
    $stmt->close();
    echo "Admin password updated. Login with $email / $password\n";
} else {
    $name = 'Admin';
    $role = 'admin';
    $status = 'active';
    $stmt = $conn->prepare('INSERT INTO users (tenant_id, name, email, password_hash, role, status) VALUES (1, ?, ?, ?, ?, ?)');
    $stmt->bind_param('sssss', $name, $email, $hash, $role, $status);
    $stmt->execute();
    $stmt->close();
    echo "Admin user created. Login with $email / $password\n";
}
