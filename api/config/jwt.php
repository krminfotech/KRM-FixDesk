<?php
/**
 * Simple JWT encode/decode without external libs.
 * Uses HS256.
 */

define('JWT_SECRET', 'krm_fixdesk_jwt_secret_change_in_production_2024');
define('JWT_EXPIRY_SECONDS', 86400 * 7); // 7 days

function jwt_encode($payload) {
    $header = ['typ' => 'JWT', 'alg' => 'HS256'];
    $payload['iat'] = time();
    $payload['exp'] = time() + JWT_EXPIRY_SECONDS;
    $b64header = base64url_encode(json_encode($header));
    $b64payload = base64url_encode(json_encode($payload));
    $signature = hash_hmac('sha256', $b64header . '.' . $b64payload, JWT_SECRET, true);
    $b64sig = base64url_encode($signature);
    return $b64header . '.' . $b64payload . '.' . $b64sig;
}

function jwt_decode($token) {
    $parts = explode('.', $token);
    if (count($parts) !== 3) {
        return null;
    }
    $signature = base64url_decode($parts[2]);
    $expected = hash_hmac('sha256', $parts[0] . '.' . $parts[1], JWT_SECRET, true);
    if (!hash_equals($expected, $signature)) {
        return null;
    }
    $payload = json_decode(base64url_decode($parts[1]), true);
    if (!$payload || !isset($payload['exp']) || $payload['exp'] < time()) {
        return null;
    }
    return $payload;
}

function base64url_encode($data) {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64url_decode($data) {
    return base64_decode(strtr($data, '-_', '+/'));
}
