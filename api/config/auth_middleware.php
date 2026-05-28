<?php
/**
 * JWT auth middleware - include after cors.php
 * Sets $auth_user and $tenant_id from token, or returns 401.
 */

$auth_user = null;
$tenant_id = null;

$headers = getallheaders();
$auth = isset($headers['Authorization']) ? $headers['Authorization'] : (isset($headers['authorization']) ? $headers['authorization'] : '');
if (preg_match('/Bearer\s+(.+)$/i', $auth, $m)) {
    $payload = jwt_decode(trim($m[1]));
    if ($payload && isset($payload['user_id'], $payload['tenant_id'], $payload['role'])) {
        $auth_user = [
            'id' => (int) $payload['user_id'],
            'tenant_id' => (int) $payload['tenant_id'],
            'email' => $payload['email'] ?? '',
            'role' => $payload['role']
        ];
        $tenant_id = (int) $payload['tenant_id'];
    }
}

if (!$auth_user || !$tenant_id) {
    http_response_code(401);
    echo json_encode(['status' => false, 'message' => 'Unauthorized']);
    exit;
}
