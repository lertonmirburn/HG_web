<?php
// Cho phép CORS để Frontend gọi API không bị chặn
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once '../config/database.php';

try {
    // Lấy tất cả linh kiện, dịch vụ, máy cũ sắp xếp theo loại và tên
    $sql = "SELECT id, item_name, item_type, price, warranty_months, stock_quantity, description 
            FROM inventory 
            ORDER BY item_type ASC, item_name ASC";
            
    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    
    $inventoryItems = $stmt->fetchAll();

    echo json_encode([
        'status' => 'success',
        'data' => $inventoryItems
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi truy xuất kho hàng: ' . $e->getMessage()
    ]);
}
?>