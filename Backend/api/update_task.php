<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';

// Chỉ nhận Request dạng POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Chỉ chấp nhận POST request']);
    exit;
}

// Đọc dữ liệu JSON từ ReactJS gửi lên
$data = json_decode(file_get_contents("php://input"));

if (!isset($data->ticket_id) || !isset($data->status)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Thiếu mã đơn (ticket_id) hoặc trạng thái (status).']);
    exit;
}

try {
    // Nếu trạng thái chuyển thành "Đã xong" hoặc "Đã giao", hệ thống tự chốt giờ hoàn thành (completed_at)
    $isCompleted = ($data->status === 'Đã xong' || $data->status === 'Đã giao');
    $completedAt = $isCompleted ? date('Y-m-d H:i:s') : null;
    
    if ($isCompleted) {
        $sql = "UPDATE service_tickets SET status = ?, completed_at = ? WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$data->status, $completedAt, $data->ticket_id]);
    } else {
        // Nếu quay lại trạng thái "Đang xử lý", xóa trắng giờ hoàn thành cũ đi
        $sql = "UPDATE service_tickets SET status = ?, completed_at = NULL WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$data->status, $data->ticket_id]);
    }
    
    echo json_encode([
        'status' => 'success', 
        'message' => 'Đã cập nhật trạng thái đơn thành: ' . $data->status
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error', 
        'message' => 'Lỗi cập nhật trạng thái: ' . $e->getMessage()
    ]);
}
?>