<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/jwt.php';

$input = json_decode(file_get_contents('php://input'), true) ?: [];
$email = isset($input['email']) ? trim($input['email']) : '';
$password = isset($input['password']) ? $input['password'] : '';

if ($email === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['status' => false, 'message' => 'Email and password required']);
    exit;
}

$conn = get_db_connection();
if (!$conn) {
    http_response_code(500);
    echo json_encode(['status' => false, 'message' => 'Database error']);
    exit;
}

$email_safe = $conn->real_escape_string($email);
$stmt = $conn->prepare('SELECT id, tenant_id, name, email, password_hash, role, status FROM users WHERE email = ? LIMIT 1');
$stmt->bind_param('s', $email_safe);
$stmt->execute();
$res = $stmt->get_result();
$user = $res->fetch_assoc();
$stmt->close();

if (!$user || $user['status'] !== 'active') {
    echo json_encode(['status' => false, 'message' => 'Invalid credentials']);
    exit;
}

if (!password_verify($password, $user['password_hash'])) {
    echo json_encode(['status' => false, 'message' => 'Invalid credentials']);
    exit;
}

$token = jwt_encode([
    'user_id' => (int) $user['id'],
    'tenant_id' => (int) $user['tenant_id'],
    'email' => $user['email'],
    'role' => $user['role']
]);

echo json_encode([
    'status' => true,
    'message' => 'Login successful',
    'data' => [
        'token' => $token,
        'user' => [
            'id' => (int) $user['id'],
            'tenant_id' => (int) $user['tenant_id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'role' => $user['role']
        ]
    ]
]);
