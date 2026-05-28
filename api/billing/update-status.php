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
$paid_amount = isset($input['paid_amount']) ? (float) $input['paid_amount'] : null;

if ($id <= 0 || !in_array($status, ['unpaid', 'paid', 'partial'])) {
    echo json_encode(['status' => false, 'message' => 'Valid id and status (unpaid|paid|partial) required']);
    exit;
}

$tenant_id = (int) $tenant_id;
if ($paid_amount !== null) {
    $stmt = $conn->prepare('UPDATE service_bills SET status = ?, paid_amount = ? WHERE id = ? AND tenant_id = ?');
    $stmt->bind_param('sdii', $status, $paid_amount, $id, $tenant_id);
} else {
    $stmt = $conn->prepare('UPDATE service_bills SET status = ? WHERE id = ? AND tenant_id = ?');
    $stmt->bind_param('sii', $status, $id, $tenant_id);
}

if ($stmt->execute() && $stmt->affected_rows >= 0) {
    echo json_encode(['status' => true, 'message' => 'Bill updated']);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to update']);
}
$stmt->close();
