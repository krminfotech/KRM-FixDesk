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
$reminder_date = isset($input['reminder_date']) ? trim($input['reminder_date']) : '';
$reminder_type = isset($input['reminder_type']) ? trim($input['reminder_type']) : '';
$notes = isset($input['notes']) ? trim($input['notes']) : '';

if ($customer_id <= 0 || $reminder_date === '') {
    echo json_encode(['status' => false, 'message' => 'Customer and reminder date required']);
    exit;
}

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('INSERT INTO service_reminders (tenant_id, customer_id, device_id, reminder_date, reminder_type, notes) VALUES (?, ?, ?, ?, ?, ?)');
$stmt->bind_param('iiisss', $tenant_id, $customer_id, $device_id, $reminder_date, $reminder_type, $notes);

if ($stmt->execute()) {
    echo json_encode(['status' => true, 'message' => 'Reminder created', 'data' => ['id' => (int) $conn->insert_id]]);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to create reminder']);
}
$stmt->close();
