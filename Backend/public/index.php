<?php
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../src/helpers.php';
require_once __DIR__ . '/../src/auth_controller.php';
require_once __DIR__ . '/../src/middleware.php';
require_once __DIR__ . '/../api/modules.php';

cors();
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

header("Content-Type: application/json");

// Route handling
switch ([$method, $path]) {
    case ['POST', '/api/register']:
        register();
        break;
    case ['POST', '/api/login']:
        login();
        break;
    case ['POST', '/api/refresh']:
        refresh();
        break;
    case ['POST', '/api/logout']:
        logout();
        break;

    case ['GET', '/api/me']:
        $claims = requireAuth();
        me($claims);
        break;

    case ['GET', '/api/modules']:
        requireAuth();
        getModules();
        break;
    case ['GET', preg_match('/\/api\/modules\/(\d+)/', $path, $matches) ? $path : null]:
        requireAuth();
        getModules($matches[1]);
        break;
    case ['POST', '/api/modules']:
        requireAuth();
        createModule();
        break;
    // Update dengan JSON (PUT)
    // case ['PUT', preg_match('/\/api\/modules\/(\d+)/', $path, $matches) ? $path : null]:
    //     requireAuth();
    //     updateModuleJson($matches[1]); // fungsi khusus update tanpa file
    //     break;

    // Update dengan file (POST)
    case ['POST', preg_match('/\/api\/modules\/(\d+)/', $path, $matches) ? $path : null]:
        requireAuth();
        updateModule($matches[1]); // fungsi update dengan file
        break;

    case ['DELETE', preg_match('/\/api\/modules\/(\d+)/', $path, $matches) ? $path : null]:
        requireAuth();
        deleteModule($matches[1]);
        break;

    // Contoh protected resource
    case ['GET', '/api/secret']:
        $claims = requireAuth();
        json(['message' => 'Hello {$claims->sub, this is protected']);
        break;

    default:
        json(['message' => 'Not Found'], 404);
        break;
}
