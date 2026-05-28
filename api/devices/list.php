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
$customer_id = isset($_GET['customer_id']) ? (int) $_GET['customer_id'] : 0;

$sql = "SELECT d.id, d.customer_id, d.device_name, d.brand, d.model, d.serial_number, d.installation_date, d.warranty_months, d.notes, d.created_at,
        c.name AS customer_name FROM devices d
        LEFT JOIN customers c ON c.id = d.customer_id AND c.tenant_id = d.tenant_id
        WHERE d.tenant_id = $tenant_id";
if ($customer_id > 0) {
    $sql .= " AND d.customer_id = $customer_id";
}
$sql .= " ORDER BY d.created_at DESC";

$res = $conn->query($sql);
$list = [];
while ($row = $res->fetch_assoc()) {
    $list[] = $row;
}

echo json_encode(['status' => true, 'message' => 'Data fetched', 'data' => $list]);
