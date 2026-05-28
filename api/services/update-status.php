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
$status = isset($input['status']) ? trim($input['status']) : '';
$assigned_technician_id = isset($input['assigned_technician_id']) ? (int) $input['assigned_technician_id'] : null;

if ($id <= 0) {
    echo json_encode(['status' => false, 'message' => 'Valid service id required']);
    exit;
}

$valid_status = in_array($status, ['pending', 'assigned', 'in_progress', 'completed', 'cancelled']) ? $status : null;
$tenant_id = (int) $tenant_id;

if ($valid_status) {
    if ($assigned_technician_id !== null) {
        $stmt = $conn->prepare('UPDATE services SET status=?, assigned_technician_id=? WHERE id=? AND tenant_id=?');
        $stmt->bind_param('siii', $valid_status, $assigned_technician_id, $id, $tenant_id);
    } else {
        $stmt = $conn->prepare('UPDATE services SET status=? WHERE id=? AND tenant_id=?');
        $stmt->bind_param('sii', $valid_status, $id, $tenant_id);
    }
} elseif ($assigned_technician_id !== null) {
    $stmt = $conn->prepare('UPDATE services SET assigned_technician_id=?, status=? WHERE id=? AND tenant_id=?');
    $s = 'assigned';
    $stmt->bind_param('isii', $assigned_technician_id, $s, $id, $tenant_id);
} else {
    echo json_encode(['status' => false, 'message' => 'Status or technician required']);
    exit;
}

if ($stmt->execute() && $stmt->affected_rows >= 0) {
    echo json_encode(['status' => true, 'message' => 'Service updated']);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to update']);
}
$stmt->close();
