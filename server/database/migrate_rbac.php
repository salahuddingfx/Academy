<?php

declare(strict_types=1);

require dirname(__DIR__) . '/vendor/autoload.php';

use Dotenv\Dotenv;

Dotenv::createImmutable(dirname(__DIR__))->safeLoad();

$host = $_ENV['DB_HOST'] ?? '127.0.0.1';
$port = $_ENV['DB_PORT'] ?? '3306';
$db   = $_ENV['DB_DATABASE'] ?? 'web_dev_academy';
$user = $_ENV['DB_USERNAME'] ?? 'root';
$pass = $_ENV['DB_PASSWORD'] ?? '';

$pdo = new PDO(
    "mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4",
    $user,
    $pass,
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

$alters = [
    "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = '{$db}' AND TABLE_NAME = 'users' AND COLUMN_NAME = 'role'"
        => "ALTER TABLE users ADD COLUMN role ENUM('student','instructor','moderator','admin') NOT NULL DEFAULT 'student' AFTER password_hash",
    "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = '{$db}' AND TABLE_NAME = 'users' AND COLUMN_NAME = 'is_active'"
        => "ALTER TABLE users ADD COLUMN is_active BOOLEAN NOT NULL DEFAULT TRUE AFTER role",
    "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = '{$db}' AND TABLE_NAME = 'submissions' AND COLUMN_NAME = 'feedback'"
        => "ALTER TABLE submissions ADD COLUMN feedback TEXT DEFAULT NULL AFTER status",
    "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = '{$db}' AND TABLE_NAME = 'submissions' AND COLUMN_NAME = 'graded_by'"
        => "ALTER TABLE submissions ADD COLUMN graded_by INT DEFAULT NULL AFTER feedback",
    "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = '{$db}' AND TABLE_NAME = 'contact_messages' AND COLUMN_NAME = 'status'"
        => "ALTER TABLE contact_messages ADD COLUMN status ENUM('new','in_progress','resolved') NOT NULL DEFAULT 'new' AFTER message",
];

foreach ($alters as $checkSql => $alterSql) {
    $exists = (int) $pdo->query($checkSql)->fetchColumn();
    if ($exists === 0) {
        $pdo->exec($alterSql);
        echo "Applied: {$alterSql}\n";
    }
}

$staffAccounts = [
    [
        'name' => 'Admin Salah',
        'username' => 'admin',
        'email' => 'admin@webdevacademy.com',
        'password' => 'admin123',
        'role' => 'admin',
    ],
    [
        'name' => 'Instructor Rafi',
        'username' => 'instructor',
        'email' => 'instructor@webdevacademy.com',
        'password' => 'staff123',
        'role' => 'instructor',
    ],
    [
        'name' => 'Moderator Nadia',
        'username' => 'moderator',
        'email' => 'moderator@webdevacademy.com',
        'password' => 'staff123',
        'role' => 'moderator',
    ],
];

$stmtCheck = $pdo->prepare('SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1');
$stmtInsert = $pdo->prepare(
    'INSERT INTO users (name, username, email, password_hash, role, is_active, domains) VALUES (?, ?, ?, ?, ?, 1, ?)'
);

foreach ($staffAccounts as $acc) {
    $stmtCheck->execute([$acc['email'], $acc['username']]);
    if (!$stmtCheck->fetch()) {
        $stmtInsert->execute([
            $acc['name'],
            $acc['username'],
            $acc['email'],
            password_hash($acc['password'], PASSWORD_BCRYPT),
            $acc['role'],
            json_encode(['Frontend', 'Backend & APIs']),
        ]);
        echo "Seeded {$acc['role']}: {$acc['email']}\n";
    }
}

echo "RBAC migration & staff seed complete!\n";
