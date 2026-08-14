<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
// Không set Content-Type là application/json ở header ban đầu vì upload file dùng multipart/form-data
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once '../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Chỉ chấp nhận POST request']);
    exit;
}

// Kiểm tra xem có file được gửi lên không
if (!isset($_FILES['file'])) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Không tìm thấy file tải lên.']);
    exit;
}

// Lấy thông tin metadata đi kèm từ Frontend
$referenceId = $_POST['reference_id'] ?? null;     // ID của phiếu sửa (ticket_id)
$referenceType = $_POST['reference_type'] ?? 'ticket'; // Mặc định là ticket
$uploadType = $_POST['upload_type'] ?? 'Ảnh máy khách'; // 'Hóa đơn', 'Ảnh máy khách', 'Video bằng chứng'

if (!$referenceId) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Thiếu ID phiếu sửa chữa (reference_id).']);
    exit;
}

$file = $_FILES['file'];
$fileName = $file['name'];
$fileTmpName = $file['tmp_name'];
$fileSize = $file['size'];
$fileError = $file['error'];

// Kiểm tra lỗi hệ thống khi upload
if ($fileError !== UPLOAD_ERR_OK) {
    echo json_encode(['status' => 'error', 'message' => 'Lỗi upload file (Mã lỗi: ' . $fileError . ')']);
    exit;
}

// 1. KIỂM TRA ĐỊNH DẠNG FILE (CHỈ CHO PHÉP ẢNH VÀ VIDEO)
$allowedMimeTypes = [
    'image/jpeg', 'image/png', 'image/webp', 'image/gif', // Hình ảnh
    'video/mp4', 'video/quicktime', 'video/x-msvideo'     // Video (MP4, MOV, AVI)
];
$fileMimeType = mime_content_type($fileTmpName);

if (!in_array($fileMimeType, $allowedMimeTypes)) {
    echo json_encode(['status' => 'error', 'message' => 'Chỉ cho phép tải lên Hình ảnh (JPG, PNG) và Video (MP4, MOV).']);
    exit;
}

// 2. KIỂM TRA DUNG LƯỢNG (Giới hạn: Hình ảnh/Video <= 50MB)
$maxFileSize = 50 * 1024 * 1024; // 50MB
if ($fileSize > $maxFileSize) {
    echo json_encode(['status' => 'error', 'message' => 'Dung lượng file quá lớn. Vui lòng upload file dưới 50MB.']);
    exit;
}

// 3. TẠO TÊN FILE BẢO MẬT VÀ ĐỘC NHẤT
// Lấy đuôi mở rộng của file (VD: .jpg, .mp4)
$fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
// Tên mới = ID_Phiếu_NămThángNgày_GiờPhútGiây_Random.Đuôi (Đảm bảo 100% không trùng)
$newFileName = $referenceType . '_' . $referenceId . '_' . date('Ymd_His') . '_' . uniqid() . '.' . $fileExt;

// 4. XÁC ĐỊNH THƯ MỤC LƯU TRỮ VÀ LƯU FILE
// Dù là video hay ảnh, ta lưu chung vào storage/images/ (hoặc bạn có thể tự tạo thư mục videos riêng sau này)
$uploadDir = '../storage/images/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true); // Tự động tạo thư mục nếu chưa có
}

$destinationPath = $uploadDir . $newFileName;

if (move_uploaded_file($fileTmpName, $destinationPath)) {
    // 5. LƯU ĐƯỜNG DẪN VÀO DATABASE
    try {
        // Lưu đường dẫn tương đối để Web ReactJS dễ dàng gọi ra hiển thị
        $dbFilePath = '/backend/storage/images/' . $newFileName; 
        
        $sql = "INSERT INTO attachments (reference_id, reference_type, file_path, upload_type) VALUES (?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$referenceId, $referenceType, $dbFilePath, $uploadType]);

        $attachmentId = $pdo->lastInsertId();

        echo json_encode([
            'status' => 'success',
            'message' => 'Đã lưu bằng chứng thành công!',
            'data' => [
                'id' => $attachmentId,
                'file_path' => $dbFilePath,
                'upload_type' => $uploadType
            ]
        ]);

    } catch (PDOException $e) {
        // Nếu lỗi Database, xóa luôn file vừa lưu để dọn rác
        unlink($destinationPath);
        http_response_code(500);
        echo json_encode(['status' => 'error', 'message' => 'Lỗi cập nhật CSDL: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Không thể lưu file vào ổ cứng máy chủ. Vui lòng kiểm tra quyền thư mục.']);
}
?>