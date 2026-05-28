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
$device_name = isset($input['device_name']) ? trim($input['device_name']) : '';
$brand = isset($input['brand']) ? trim($input['brand']) : '';
$model = isset($input['model']) ? trim($input['model']) : '';
$serial_number = isset($input['serial_number']) ? trim($input['serial_number']) : '';
$installation_date = isset($input['installation_date']) ? trim($input['installation_date']) : null;
$warranty_months = isset($input['warranty_months']) ? (int) $input['warranty_months'] : 0;
$notes = isset($input['notes']) ? trim($input['notes']) : '';

if ($customer_id <= 0 || $device_name === '') {
    echo json_encode(['status' => false, 'message' => 'Customer and device name required']);
    exit;
}

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('INSERT INTO devices (tenant_id, customer_id, device_name, brand, model, serial_number, installation_date, warranty_months, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
$stmt->bind_param('iisssssis', $tenant_id, $customer_id, $device_name, $brand, $model, $serial_number, $installation_date, $warranty_months, $notes);

if ($stmt->execute()) {
    echo json_encode(['status' => true, 'message' => 'Device created', 'data' => ['id' => (int) $conn->insert_id]]);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to create device']);
}
$stmt->close();
