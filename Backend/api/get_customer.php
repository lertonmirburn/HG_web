<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once '../config/database.php';

// Kiểm tra xem Frontend có gửi số điện thoại (phone) lên không
if (!isset($_GET['phone']) || empty(trim($_GET['phone']))) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Vui lòng cung cấp số điện thoại để tra cứu.']);
    exit;
}

$phone = trim($_GET['phone']);

try {
    $stmt = $pdo->prepare("SELECT * FROM customers WHERE phone LIKE ? LIMIT 1");
    $stmt->execute(["%$phone%"]);
    $customer = $stmt->fetch();

    if (!$customer) {
        // Không tìm thấy khách
        echo json_encode(['status' => 'not_found', 'message' => 'Không tìm thấy dữ liệu khách hàng này trên hệ thống.']);
        exit;
    }

    $customerId = $customer['id'];

    $stmt = $pdo->prepare("SELECT * FROM devices WHERE customer_id = ? ORDER BY id DESC");
    $stmt->execute([$customerId]);
    $devices = $stmt->fetchAll();

    $stmt = $pdo->prepare("
        SELECT st.*, d.device_category, d.brand, d.model_name 
        FROM service_tickets st
        LEFT JOIN devices d ON st.device_id = d.id
        WHERE st.customer_id = ? 
        ORDER BY st.created_at DESC
    ");
    $stmt->execute([$customerId]);
    $tickets = $stmt->fetchAll();

    $ticketIds = array_column($tickets, 'id');
    $warranties = [];
    $attachments = [];

    if (!empty($ticketIds)) {
        // Lấy lịch sử bảo hành của các phiếu này
        $inQuery = implode(',', array_fill(0, count($ticketIds), '?'));
        
        $stmtW = $pdo->prepare("SELECT * FROM warranty_logs WHERE ticket_id IN ($inQuery) ORDER BY handled_at ASC");
        $stmtW->execute($ticketIds);
        $warranties = $stmtW->fetchAll();

        // Lấy ảnh đính kèm (Hóa đơn, máy khách) của các phiếu này
        $stmtA = $pdo->prepare("SELECT * FROM attachments WHERE reference_type = 'ticket' AND reference_id IN ($inQuery)");
        $stmtA->execute($ticketIds);
        $attachments = $stmtA->fetchAll();
    }

    echo json_encode([
        'status' => 'success',
        'data' => [
            'profile' => $customer,
            'devices' => $devices,
            'service_tickets' => $tickets,
            'warranty_logs' => $warranties,
            'attachments' => $attachments
        ]
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi truy xuất dữ liệu khách hàng: ' . $e->getMessage()
    ]);
}
?>