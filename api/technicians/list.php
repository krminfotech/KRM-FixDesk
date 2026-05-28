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

$tenant_id = (int) $tenant_id;
$res = $conn->query("SELECT id, name, mobile, address, status, created_at FROM technicians WHERE tenant_id = $tenant_id ORDER BY name ASC");
$list = [];
while ($row = $res->fetch_assoc()) {
    $list[] = $row;
}

echo json_encode(['status' => true, 'message' => 'Data fetched', 'data' => $list]);
