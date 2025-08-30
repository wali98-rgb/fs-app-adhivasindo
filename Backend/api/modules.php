<?php
require_once __DIR__ . '/../src/db.php';
require_once __DIR__ . '/../src/middleware.php';

// Read modules
function getModules($id = null)
{
    $pdo = db();

    if ($id) {
        $stmt = $pdo->prepare("SELECT * FROM modules WHERE id_modul=?");
        $stmt->execute([$id]);
        $module = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($module) {
            echo json_encode($module);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "Module tidak ditemukan"]);
        }
    } else {
        $stmt = $pdo->query("SELECT * FROM modules ORDER BY id_modul DESC");
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }
}

// Create module
function createModule()
{
    $pdo = db();
    $name     = $_POST["name"] ?? "";
    $class_name  = $_POST["class_name"] ?? "[]";
    $category = $_POST["category"] ?? "";

    $coverPath = null;
    if (!empty($_FILES["cover"]["name"])) {
        $targetDir = "uploads/";
        if (!is_dir($targetDir)) mkdir($targetDir, 0777, true);

        $filename = time() . "_" . basename($_FILES["cover"]["name"]);
        $targetFile = $targetDir . $filename;

        if (move_uploaded_file($_FILES["cover"]["tmp_name"], $targetFile)) {
            $coverPath = $targetFile;
        }
    }

    $stmt = $pdo->prepare("INSERT INTO modules (name, class_name, category, cover) VALUES (?, ?, ?, ?)");
    $stmt->execute([$name, json_encode(explode(",", $class_name)), $category, $coverPath]);

    echo json_encode(["message" => "Module berhasil ditambahkan"]);
}

// Update module
function updateModule($id)
{
    $pdo = db();

    // Ambil data lama
    $stmt = $pdo->prepare("SELECT * FROM modules WHERE id_modul=?");
    $stmt->execute([$id]);
    $old = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$old) {
        http_response_code(404);
        echo json_encode(["error" => "Module tidak ditemukan"]);
        return;
    }

    $name       = $old["name"];
    $class_name = $old["class_name"]; // simpan string, jangan decode dulu
    $category   = $old["category"];
    $coverPath  = $old["cover"];

    // Kalau request JSON
    if (isset($_SERVER["CONTENT_TYPE"]) && strpos($_SERVER["CONTENT_TYPE"], "application/json") !== false) {
        $input = json_decode(file_get_contents("php://input"), true);
        $name       = $input["name"]       ?? $name;
        $class_name = $input["class_name"] ?? $class_name;
        $category   = $input["category"]   ?? $category;
    }

    // Kalau request FormData (POST)
    if (!empty($_POST)) {
        $name       = $_POST["name"] ?? $name;
        $class_name = $_POST["class_name"] ?? $class_name;
        $category   = $_POST["category"] ?? $category;
    }

    // Kalau ada file baru
    if (!empty($_FILES["cover"]["name"])) {
        $targetDir = "uploads/";
        if (!is_dir($targetDir)) mkdir($targetDir, 0777, true);

        $filename = time() . "_" . basename($_FILES["cover"]["name"]);
        $targetFile = $targetDir . $filename;

        if (move_uploaded_file($_FILES["cover"]["tmp_name"], $targetFile)) {
            $coverPath = $targetFile;
        }
    }

    // Update
    $stmt = $pdo->prepare("UPDATE modules SET name=?, class_name=?, category=?, cover=? WHERE id_modul=?");
    $stmt->execute([$name, is_array($class_name) ? json_encode($class_name) : $class_name, $category, $coverPath, $id]);

    echo json_encode(["message" => "Module berhasil diperbarui"]);
}


// Delete module
function deleteModule($id)
{
    $pdo = db();
    $stmt = $pdo->prepare("DELETE FROM modules WHERE id_modul=?");
    $stmt->execute([$id]);

    echo json_encode(["message" => "Module berhasil dihapus"]);
}
