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
$name = isset($input['name']) ? trim($input['name']) : '';
$mobile = isset($input['mobile']) ? trim($input['mobile']) : '';
$whatsapp = isset($input['whatsapp']) ? trim($input['whatsapp']) : $mobile;
$email = isset($input['email']) ? trim($input['email']) : '';
$address = isset($input['address']) ? trim($input['address']) : '';

if ($name === '' || $mobile === '') {
    echo json_encode(['status' => false, 'message' => 'Name and mobile required']);
    exit;
}

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('INSERT INTO customers (tenant_id, name, mobile, whatsapp, email, address) VALUES (?, ?, ?, ?, ?, ?)');
$stmt->bind_param('isssss', $tenant_id, $name, $mobile, $whatsapp, $email, $address);

if ($stmt->execute()) {
    $id = $conn->insert_id;
    echo json_encode(['status' => true, 'message' => 'Customer created', 'data' => ['id' => (int) $id]]);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to create customer']);
}
$stmt->close();
