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
$part_name = isset($input['part_name']) ? trim($input['part_name']) : '';
$brand = isset($input['brand']) ? trim($input['brand']) : '';
$price = isset($input['price']) ? (float) $input['price'] : 0;
$stock_qty = isset($input['stock_qty']) ? (int) $input['stock_qty'] : 0;

if ($part_name === '') {
    echo json_encode(['status' => false, 'message' => 'Part name required']);
    exit;
}

$tenant_id = (int) $tenant_id;
$stmt = $conn->prepare('INSERT INTO spare_parts (tenant_id, part_name, brand, price, stock_qty) VALUES (?, ?, ?, ?, ?)');
$stmt->bind_param('issdi', $tenant_id, $part_name, $brand, $price, $stock_qty);

if ($stmt->execute()) {
    echo json_encode(['status' => true, 'message' => 'Spare part created', 'data' => ['id' => (int) $conn->insert_id]]);
} else {
    echo json_encode(['status' => false, 'message' => 'Failed to create spare part']);
}
$stmt->close();
