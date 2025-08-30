<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/jwt.php';
require_once __DIR__ . '/helpers.php';

function register()
{
    $b = getJsonBody();

    if (empty($b['name'] || empty($b['email']) || empty($b['password']))) {
        json(['message' => 'Name, Email, Password required'], 422);
    }

    $pdo = db();
    // Cek email unik
    $stmt = $pdo->prepare("SELECT id_user FROM users WHERE email = ? LIMIT 1");
    $stmt->execute([$b['email']]);

    if ($stmt->fetch()) json(['message' => 'Email already registered'], 409);

    $hash = password_hash($b['password'], PASSWORD_BCRYPT);
    $stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $stmt->execute([$b['name'], $b['email'], $hash]);

    json(['message' => 'User registered'], 201);
}

function login()
{
    $b = getJsonBody();

    if (empty($b['email']) || empty($b['password'])) {
        json(['message' => 'Email, Password required'], 422);
    }

    $pdo = db();

    $stmt = $pdo->prepare("SELECT id_user, name, email, password FROM users WHERE email = ? LIMIT 1");
    $stmt->execute([$b['email']]);
    $u = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$u || !password_verify($b['password'], $u['password'])) {
        json(['message' => 'Invalid credentials'], 401);
    }

    $claims = [
        'sub' => $u['id_user'],
        'name' => $u['name'],
        'email' => $u['email']
    ];

    $access = makeAccessToken($claims);
    $refresh = makeRefreshToken(['sub' => $u['id_user']]);

    setRefreshCookie($refresh);
    json([
        'accessToken' => $access,
        'user' => [
            'id_user' => $u['id_user'],
            'name' => $u['name'],
            'email' => $u['email']
        ]
    ]);
}

function me($jwtClaims)
{
    // JWTClaims dari requireAuth middleware';
    $pdo = db();

    $stmt = $pdo->prepare("SELECT id_user, name, email, created_at FROM users WHERE id_user = ? LIMIT 1");
    $stmt->execute([$jwtClaims->sub]);
    $u = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$u) json(['message' => 'Not found'], 404);

    json(['user' => $u]);
}

function refresh()
{
    $cookie = $_COOKIE['refresh_token'] ?? '';

    if (!$cookie) json(['message' => 'No refresh token'], 401);

    try {
        $decoded = verifyRefreshToken($cookie);
        $claims = ['sub' => $decoded->sub];
        $newAccess = makeAccessToken($claims);
        $newRefresh = makeRefreshToken($claims); // rotasi refresh token

        setRefreshCookie($newRefresh);
        json(['accessToken' => $newAccess]);
    } catch (Throwable $e) {
        json(['message' => 'Invalid refresh token'], 401);
    }
}

function logout()
{
    // Optional: blacklist refresh token di server. Di contoh ini cukup menghapus cookie
    clearRefreshCookie();
    json(['message' => 'Logged out']);
}
