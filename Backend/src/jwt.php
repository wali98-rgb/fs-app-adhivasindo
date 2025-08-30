<?php

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

function makeAccessToken(array $claims): string
{
    $now = time();
    $payload = array_merge($claims, [
        'iss' => $_ENV['JWT_ISSUER'],
        'iat' => $now,
        'ibf' => $now,
        'exp' => $now + (int)$_ENV['ACCESS_TTL_SECONDS'],
        'type' => 'access'
    ]);

    return JWT::encode($payload, $_ENV['JWT_ACCESS_SECRET'], 'HS256');
}

function makeRefreshToken(array $claims): string
{
    $now = time();
    $payload = array_merge($claims, [
        'iss' => $_ENV['JWT_ISSUER'],
        'iat' => $now,
        'ibf' => $now,
        'exp' => $now + (int)$_ENV['REFRESH_TTL_SECONDS'],
        'type' => 'refresh'
    ]);

    return JWT::encode($payload, $_ENV['JWT_REFRESH_SECRET'], 'HS256');
}

function verifyAccessToken(string $jwt)
{
    return JWT::decode($jwt, new Key($_ENV['JWT_ACCESS_SECRET'], 'HS256'));
}

function verifyRefreshToken(string $jwt)
{
    return JWT::decode($jwt, new Key($_ENV['JWT_REFRESH_SECRET'], 'HS256'));
}
