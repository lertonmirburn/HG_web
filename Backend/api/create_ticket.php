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

// Đọc dữ liệu JSON từ Frontend gửi lên (ReactJS)
$data = json_decode(file_get_contents("php://input"));

if (!isset($data->PhoneNumber) || !isset($data->FullName) || !isset($data->DeviceCategory)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Thiếu thông tin bắt buộc (Tên, SĐT, Loại máy)']);
    exit;
}

try {
    // BẮT ĐẦU TRANSACTION: Bảo vệ tính toàn vẹn của dữ liệu
    $pdo->beginTransaction();

    // ==========================================
    // BƯỚC 1: XỬ LÝ KHÁCH HÀNG (Tìm hoặc Tạo mới)
    // ==========================================
    $stmt = $pdo->prepare("SELECT CustomerID FROM Customers WHERE PhoneNumber = ?");
    $stmt->execute([$data->PhoneNumber]);
    $customer = $stmt->fetch();
    
    if ($customer) {
        $customerID = $customer['CustomerID'];
    } else {
        $stmt = $pdo->prepare("INSERT INTO Customers (FullName, PhoneNumber, Address) VALUES (?, ?, ?)");
        $stmt->execute([$data->FullName, $data->PhoneNumber, $data->Address ?? null]);
        $customerID = $pdo->lastInsertId();
    }

    // ==========================================
    // BƯỚC 2: TRA CỨU ID CỦA LOẠI THIẾT BỊ VÀ TRẠNG THÁI
    // ==========================================
    // Lấy CategoryID (VD: Laptop = 1, PC = 2)
    $stmt = $pdo->prepare("SELECT CategoryID FROM Categories WHERE CategoryName = ?");
    $stmt->execute([$data->DeviceCategory]);
    $categoryID = $stmt->fetchColumn();
    if (!$categoryID) throw new Exception("Loại thiết bị không tồn tại trong hệ thống.");

    // Lấy StatusID mặc định là 'Received for Repair'
    $stmt = $pdo->prepare("SELECT StatusID FROM DeviceStatuses WHERE StatusName = 'Received for Repair'");
    $stmt->execute();
    $statusID = $stmt->fetchColumn();
    if (!$statusID) $statusID = 1; // Fallback

    // ==========================================
    // BƯỚC 3: TẠO THIẾT BỊ GỐC (Bảng Devices)
    // ==========================================
    $deviceName = ($data->Brand ?? 'Unknown') . ' ' . ($data->Model ?? '');
    $stmt = $pdo->prepare("INSERT INTO Devices (CategoryID, StatusID, OwnerCustomerID, Name, Brand, Model, SerialNumber) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $categoryID, $statusID, $customerID, $deviceName, 
        $data->Brand ?? 'Unknown', $data->Model ?? 'Unknown', $data->SerialNumber ?? null
    ]);
    $deviceID = $pdo->lastInsertId();

    // ==========================================
    // BƯỚC 4: TẠO THÔNG SỐ CHI TIẾT (Sub-type Tables)
    // ==========================================
    if (strtoupper($data->DeviceCategory) === 'LAPTOP') {
        $stmt = $pdo->prepare("INSERT INTO Laptops (DeviceID, CPU, RAM, Storage, GPU, ScreenSize, BatteryStatus) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$deviceID, $data->CPU ?? null, $data->RAM ?? null, $data->Storage ?? null, $data->GPU ?? null, $data->ScreenSize ?? null, $data->BatteryStatus ?? null]);
    } 
    elseif (strtoupper($data->DeviceCategory) === 'PC') {
        $stmt = $pdo->prepare("INSERT INTO PCs (DeviceID, CPU, RAM, Storage, Motherboard, PSU) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$deviceID, $data->CPU ?? null, $data->RAM ?? null, $data->Storage ?? null, $data->Motherboard ?? null, $data->PSU ?? null]);
    }

    // ==========================================
    // BƯỚC 5: TẠO PHIẾU SỬA CHỮA (Bảng Repairs)
    // ==========================================
    // Tìm StatusID của phiếu sửa (VD: 'Pending' - Đang chờ kiểm tra)
    $stmt = $pdo->prepare("SELECT StatusID FROM RepairStatuses WHERE StatusName = 'Pending'");
    $stmt->execute();
    $repairStatusID = $stmt->fetchColumn() ?: 1;

    $stmt = $pdo->prepare("INSERT INTO Repairs (DeviceID, CustomerID, RepairStatusID, IssueDescription, EstimatedCost) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([
        $deviceID, $customerID, $repairStatusID, 
        $data->IssueDescription, $data->EstimatedCost ?? 0
    ]);
    $repairID = $pdo->lastInsertId();

    // TẤT CẢ THÀNH CÔNG -> Xác nhận lưu vào Database
    $pdo->commit();

    echo json_encode([
        'status' => 'success',
        'message' => 'Đã tạo phiếu sửa chữa thành công!',
        'data' => ['RepairID' => $repairID, 'DeviceID' => $deviceID]
    ]);

} catch (Exception $e) {
    // CÓ LỖI XẢY RA -> Hủy bỏ toàn bộ thao tác thêm mới từ Bước 1 đến giờ
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi hệ thống: ' . $e->getMessage()
    ]);
}
?>