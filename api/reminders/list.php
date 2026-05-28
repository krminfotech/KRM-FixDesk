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
$upcoming = isset($_GET['upcoming']) ? (int) $_GET['upcoming'] : 0; // days ahead

$sql = "SELECT r.id, r.customer_id, r.device_id, r.reminder_date, r.reminder_type, r.is_completed, r.notes, r.created_at,
        c.name AS customer_name, c.mobile,
        d.device_name, d.brand
        FROM service_reminders r
        LEFT JOIN customers c ON c.id = r.customer_id AND c.tenant_id = r.tenant_id
        LEFT JOIN devices d ON d.id = r.device_id AND d.tenant_id = r.tenant_id
        WHERE r.tenant_id = $tenant_id";
if ($upcoming > 0) {
    $sql .= " AND r.reminder_date >= CURDATE() AND r.reminder_date <= DATE_ADD(CURDATE(), INTERVAL $upcoming DAY) AND r.is_completed = 0";
}
$sql .= " ORDER BY r.reminder_date ASC";

$res = $conn->query($sql);
$list = [];
while ($row = $res->fetch_assoc()) {
    $list[] = $row;
}

echo json_encode(['status' => true, 'message' => 'Data fetched', 'data' => $list]);
