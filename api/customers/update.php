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
$id = isset($input['id']) ? (int) $input['id'] : 0;
$name = isset($input['name']) ? trim($input['name']) : '';
$mobile = isset($input['mobile']) ? trim($input['mobile']) : '';
$whatsapp = isset($input['whatsapp']) ? trim($input['whatsapp']) : $mobile;
$email = isset($input['email']) ? trim($input['email']) : '';
$address = isset($input['address']) ? trim($input['address']) : '';

if ($id <= 0 || $name === '' || $mobile === '') {
    echo json_encode(['status' => false, 'message' => 'Valid id, name and mobile required']);
    exit;
}

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('UPDATE customers SET name=?, mobile=?, whatsapp=?, email=?, address=? WHERE id=? AND tenant_id=?');
$stmt->bind_param('sssssii', $name, $mobile, $whatsapp, $email, $address, $id, $tenant_id);

if ($stmt->execute() && $stmt->affected_rows >= 0) {
    echo json_encode(['status' => true, 'message' => 'Customer updated']);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to update customer']);
}
$stmt->close();
