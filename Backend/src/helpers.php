<?php
function json($data, int $status = 200)
{
    http_response_code($status);
    header('Content-Type: application/json');

    echo json_encode($data);
    exit;
}

function getJsonBody()
{
    $raw = file_get_contents('php://input');
    return json_decode($raw, true) ?? [];
}

function cors()
{
    $origin = $_ENV['CORS_ORIGIN'] ?? '*';
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
}

function setRefreshCookie(string $token)
{
    // Cookie HTTP only, Secure (aktifkan secure hanya saat menggunakan HTTPS, untuk development di localhost non-HTTPS atau untuk dev bisa false)
    $secure = false; // ubah ke true jika di production dengan HTTPS

    setcookie(
        'refresh_token',
        $token,
        [
            'expires' => time() + (int)$_ENV['REFRESH_TTL_SECONDS'],
            'path' => '/api',
            'domain' => '',
            'secure' => $secure,
            'httponly' => true,
            'samesite' => 'Lax' // None, Lax, Strict tergantung kebutuhan
        ]
    );
}

function clearRefreshCookie()
{
    setcookie(
        'refresh_token',
        '',
        time() - 3600,
        '/api',
        '',
        false,
        true
    );
}
