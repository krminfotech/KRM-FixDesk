<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/jwt.php';
require_once __DIR__ . '/../config/auth_middleware.php';

$conn = get_db_connection();
if (!$conn) {
    http_response_code(500);
    echo json_encode(['status' => false, 'message' => 'Database error']);
    exit;
}

$search = isset($_GET['search']) ? $conn->real_escape_string(trim($_GET['search'])) : '';
$tenant_id = (int) $tenant_id;

$sql = "SELECT id, name, mobile, whatsapp, email, address, created_at FROM customers WHERE tenant_id = $tenant_id";
if ($search !== '') {
    $sql .= " AND (name LIKE '%$search%' OR mobile LIKE '%$search%' OR email LIKE '%$search%')";
}
$sql .= " ORDER BY name ASC";

$res = $conn->query($sql);
$list = [];
while ($row = $res->fetch_assoc()) {
    $list[] = $row;
}

echo json_encode(['status' => true, 'message' => 'Data fetched', 'data' => $list]);
