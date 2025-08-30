<?php
require_once __DIR__ . '/jwt.php';
require_once __DIR__ . '/helpers.php';

function requireAuth()
{
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? '';

    if (!preg_match('/Bearer\s+(.+)/', $auth, $matches)) {
        json(['message' => 'Unauthorized'], 401);
    }

    $token = $matches[1];

    try {
        $decoded = verifyAccessToken($token);
        return $decoded; // isi klaim JWT
    } catch (Throwable $e) {
        json(['message' => 'Invalid or expired token'], 401);
    }
}
