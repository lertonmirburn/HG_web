<?php
// Thiết lập các thông số kết nối XAMPP mặc định
$host = '127.0.0.1'; // Hoặc localhost
$db   = 'hgcomputer_db';
$user = 'root'; // User mặc định của XAMPP
$pass = '';     // Pass mặc định của XAMPP rỗng
$charset = 'utf8mb4';

// Thiết lập DSN (Data Source Name)
$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

// Cấu hình các tùy chọn bảo mật và xử lý lỗi cho PDO
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // Báo lỗi dạng Exception để dễ try/catch
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // Lấy dữ liệu dạng mảng (Array) dễ chuyển thành JSON
    PDO::ATTR_EMULATE_PREPARES   => false,                  // Tắt mô phỏng Prepare để bảo mật tuyệt đối
];

try {
    // Khởi tạo kết nối
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    // Nếu lỗi kết nối, trả về JSON báo lỗi thay vì hiện lỗi thô của PHP
    header('Content-Type: application/json');
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi kết nối cơ sở dữ liệu: ' . $e->getMessage()
    ]);
    exit;
}
?>