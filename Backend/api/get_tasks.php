<?php
// Cho phép các domain khác gọi API (CORS) và set kiểu trả về là JSON
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// Nhúng file kết nối database
require_once '../config/database.php';

try {
    // Câu lệnh SQL lấy thông tin từ nhiều bảng (Repairs, Customers, Devices, Statuses)
    $sql = "
        SELECT 
            r.RepairID,
            c.FullName AS CustomerName,
            c.PhoneNumber,
            d.Name AS DeviceName,
            d.Brand,
            r.IssueDescription,
            rs.StatusName AS RepairStatus,
            r.EstimatedCost,
            r.CreatedAt
        FROM Repairs r
        INNER JOIN Customers c ON r.CustomerID = c.CustomerID
        INNER JOIN Devices d ON r.DeviceID = d.DeviceID
        INNER JOIN RepairStatuses rs ON r.RepairStatusID = rs.StatusID
        ORDER BY r.CreatedAt DESC
        LIMIT 50
    ";

    $stmt = $pdo->query($sql);
    $tasks = $stmt->fetchAll();

    // Trả dữ liệu về cho Frontend dưới dạng JSON
    echo json_encode([
        'status' => 'success',
        'data' => $tasks
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi truy xuất dữ liệu: ' . $e->getMessage()
    ]);
}
?>