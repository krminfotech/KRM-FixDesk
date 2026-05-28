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
$address = isset($input['address']) ? trim($input['address']) : '';
$status = isset($input['status']) ? trim($input['status']) : 'active';

if ($name === '' || $mobile === '') {
    echo json_encode(['status' => false, 'message' => 'Name and mobile required']);
    exit;
}

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('INSERT INTO technicians (tenant_id, name, mobile, address, status) VALUES (?, ?, ?, ?, ?)');
$stmt->bind_param('issss', $tenant_id, $name, $mobile, $address, $status);

if ($stmt->execute()) {
    echo json_encode(['status' => true, 'message' => 'Technician created', 'data' => ['id' => (int) $conn->insert_id]]);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to create technician']);
}
$stmt->close();
