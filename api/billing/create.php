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
$service_id = isset($input['service_id']) ? (int) $input['service_id'] : 0;
$service_charge = isset($input['service_charge']) ? (float) $input['service_charge'] : 0;
$items = isset($input['items']) && is_array($input['items']) ? $input['items'] : [];
$status = isset($input['status']) ? trim($input['status']) : 'unpaid';

if ($service_id <= 0) {
    echo json_encode(['status' => false, 'message' => 'Service id required']);
    exit;
}

$tenant_id = (int) $tenant_id;

// Generate bill number
$res = $conn->query("SELECT MAX(id) as mx FROM service_bills WHERE tenant_id = $tenant_id");
$row = $res->fetch_assoc();
$bill_number = 'INV-' . date('Ymd') . '-' . str_pad(($row['mx'] ?? 0) + 1, 4, '0', STR_PAD_LEFT);

$total = $service_charge;
foreach ($items as $it) {
    $qty = (int) ($it['quantity'] ?? 1);
    $price = (float) ($it['price'] ?? 0);
    $total += $qty * $price;
}

$stmt = $conn->prepare('INSERT INTO service_bills (tenant_id, service_id, bill_number, service_charge, total_amount, status) VALUES (?, ?, ?, ?, ?, ?)');
$stmt->bind_param('iissdd', $tenant_id, $service_id, $bill_number, $service_charge, $total, $status);

if (!$stmt->execute()) {
    echo json_encode(['status' => false, 'message' => 'Failed to create bill']);
    exit;
}
$bill_id = $conn->insert_id;
$stmt->close();

foreach ($items as $it) {
    $item_type = isset($it['spare_part_id']) && $it['spare_part_id'] ? 'spare_part' : 'custom';
    $spare_part_id = isset($it['spare_part_id']) ? (int) $it['spare_part_id'] : null;
    $item_name = trim($it['item_name'] ?? 'Custom');
    $qty = (int) ($it['quantity'] ?? 1);
    $price = (float) ($it['price'] ?? 0);
    $amount = $qty * $price;
    $ins = $conn->prepare('INSERT INTO service_bill_items (tenant_id, bill_id, item_type, spare_part_id, item_name, quantity, price, amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    $ins->bind_param('iissiddd', $tenant_id, $bill_id, $item_type, $spare_part_id, $item_name, $qty, $price, $amount);
    $ins->execute();
    $ins->close();
}

echo json_encode(['status' => true, 'message' => 'Bill created', 'data' => ['id' => (int) $bill_id, 'bill_number' => $bill_number]]);
