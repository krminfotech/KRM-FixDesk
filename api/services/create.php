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

$input = json_decode(file_get_contents('php://input'), true) ?: [];
$customer_id = isset($input['customer_id']) ? (int) $input['customer_id'] : 0;
$device_id = isset($input['device_id']) ? (int) $input['device_id'] : null;
$service_type = isset($input['service_type']) ? trim($input['service_type']) : '';
$problem_description = isset($input['problem_description']) ? trim($input['problem_description']) : '';
$priority = isset($input['priority']) ? trim($input['priority']) : 'medium';
$service_date = isset($input['service_date']) ? trim($input['service_date']) : date('Y-m-d');
$assigned_technician_id = isset($input['assigned_technician_id']) ? (int) $input['assigned_technician_id'] : null;
$status = isset($input['status']) ? trim($input['status']) : 'pending';

if ($customer_id <= 0) {
    echo json_encode(['status' => false, 'message' => 'Customer required']);
    exit;
}

$valid_priority = in_array($priority, ['low', 'medium', 'high', 'urgent']) ? $priority : 'medium';
$valid_status = in_array($status, ['pending', 'assigned', 'in_progress', 'completed', 'cancelled']) ? $status : 'pending';

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('INSERT INTO services (tenant_id, customer_id, device_id, service_type, problem_description, priority, service_date, assigned_technician_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
$stmt->bind_param('iiissssis', $tenant_id, $customer_id, $device_id, $service_type, $problem_description, $valid_priority, $service_date, $assigned_technician_id, $valid_status);

if ($stmt->execute()) {
    echo json_encode(['status' => true, 'message' => 'Service created', 'data' => ['id' => (int) $conn->insert_id]]);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to create service']);
}
$stmt->close();
