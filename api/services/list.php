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
$status = isset($_GET['status']) ? $conn->real_escape_string($_GET['status']) : '';
$customer_id = isset($_GET['customer_id']) ? (int) $_GET['customer_id'] : 0;

$sql = "SELECT s.id, s.customer_id, s.device_id, s.service_type, s.problem_description, s.priority, s.service_date, s.assigned_technician_id, s.status, s.created_at,
        c.name AS customer_name, c.mobile AS customer_mobile,
        t.name AS technician_name,
        d.device_name, d.brand, d.model
        FROM services s
        LEFT JOIN customers c ON c.id = s.customer_id AND c.tenant_id = s.tenant_id
        LEFT JOIN technicians t ON t.id = s.assigned_technician_id AND t.tenant_id = s.tenant_id
        LEFT JOIN devices d ON d.id = s.device_id AND d.tenant_id = s.tenant_id
        WHERE s.tenant_id = $tenant_id";
if ($status !== '') {
    $sql .= " AND s.status = '$status'";
}
if ($customer_id > 0) {
    $sql .= " AND s.customer_id = $customer_id";
}
$sql .= " ORDER BY s.service_date DESC, s.created_at DESC";

$res = $conn->query($sql);
$list = [];
while ($row = $res->fetch_assoc()) {
    $list[] = $row;
}

echo json_encode(['status' => true, 'message' => 'Data fetched', 'data' => $list]);
