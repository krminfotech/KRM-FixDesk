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
$service_id = isset($_GET['service_id']) ? (int) $_GET['service_id'] : 0;

$sql = "SELECT b.id, b.service_id, b.bill_number, b.service_charge, b.total_amount, b.status, b.paid_amount, b.created_at
        FROM service_bills b WHERE b.tenant_id = $tenant_id";
if ($service_id > 0) {
    $sql .= " AND b.service_id = $service_id";
}
$sql .= " ORDER BY b.created_at DESC";

$res = $conn->query($sql);
$list = [];
while ($row = $res->fetch_assoc()) {
    $list[] = $row;
}

echo json_encode(['status' => true, 'message' => 'Data fetched', 'data' => $list]);
