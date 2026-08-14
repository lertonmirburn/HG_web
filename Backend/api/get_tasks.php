<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once '../config/database.php';

// Nhận tham số phân trang từ Frontend (Mặc định trang 1, mỗi trang 20 đơn)
$page = isset($_GET['page']) && is_numeric($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = isset($_GET['limit']) && is_numeric($_GET['limit']) ? (int)$_GET['limit'] : 20;
$offset = ($page - 1) * $limit;

try {
    // 1. Đếm tổng số lượng đơn hàng đang có trong hệ thống để Frontend làm nút "Trang 1, 2, 3..."
    $stmtTotal = $pdo->query("SELECT COUNT(id) FROM service_tickets");
    $totalRecords = $stmtTotal->fetchColumn();
    $totalPages = ceil($totalRecords / $limit);

    // 2. Lấy dữ liệu chi tiết của đơn (Kết nối 3 bảng: Phiếu sửa + Khách + Thiết bị)
    $sql = "
        SELECT 
            st.id AS ticket_id,
            st.reported_issue,
            st.created_by,
            st.assigned_tech,
            st.service_location,
            st.status,
            st.total_quoted_price,
            st.created_at,
            st.completed_at,
            c.full_name AS customer_name,
            c.phone AS customer_phone,
            d.device_category,
            d.brand,
            d.model_name
        FROM service_tickets st
        JOIN customers c ON st.customer_id = c.id
        JOIN devices d ON st.device_id = d.id
        ORDER BY st.created_at DESC
        LIMIT :limit OFFSET :offset
    ";

    $stmt = $pdo->prepare($sql);
    // PDO cần bind param kiểu INT cho LIMIT và OFFSET
    $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();
    
    $tasks = $stmt->fetchAll();

    // 3. Trả về Frontend
    echo json_encode([
        'status' => 'success',
        'data' => $tasks,
        'pagination' => [
            'current_page' => $page,
            'total_pages' => $totalPages,
            'total_records' => $totalRecords,
            'limit_per_page' => $limit
        ]
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi truy xuất danh sách công việc: ' . $e->getMessage()
    ]);
}
?>