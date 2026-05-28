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
$id = isset($input['id']) ? (int) $input['id'] : (isset($_GET['id']) ? (int) $_GET['id'] : 0);

if ($id <= 0) {
    echo json_encode(['status' => false, 'message' => 'Valid id required']);
    exit;
}

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('UPDATE service_reminders SET is_completed = 1, completed_at = NOW() WHERE id = ? AND tenant_id = ?');
$stmt->bind_param('ii', $id, $tenant_id);

if ($stmt->execute() && $stmt->affected_rows > 0) {
    echo json_encode(['status' => true, 'message' => 'Reminder marked completed']);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed or not found']);
}
$stmt->close();
