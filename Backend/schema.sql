-- ==========================================================
-- CƠ SỞ DỮ LIỆU HỆ THỐNG QUẢN LÝ HGCOMPUTER
-- Hỗ trợ chuẩn Tiếng Việt (utf8mb4)
-- ==========================================================

CREATE DATABASE IF NOT EXISTS hgcomputer_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hgcomputer_db;

-- 1. Bảng Khách Hàng (customers)
CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL UNIQUE,
    address TEXT,
    is_new_customer BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Bảng Thông Tin Thiết Bị / Máy Khách (devices)
-- Lưu trữ cấu hình và tình trạng phần cứng lúc nhận máy
CREATE TABLE devices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    device_type VARCHAR(50) DEFAULT 'Laptop', -- Laptop hoặc PC
    
    -- Cấu hình (Specs)
    spec_cpu VARCHAR(100),
    spec_ram VARCHAR(100), -- VD: 8GB, 2 thanh, 3200MHz, Corsair
    spec_storage VARCHAR(100), -- VD: 512GB, 1 thanh, SSD NVMe, Good, Kingston
    spec_vga VARCHAR(100), -- VD: GTX 1650, 4GB
    spec_psu VARCHAR(100), -- Nguồn (PC)
    spec_mainboard VARCHAR(100),
    
    -- Tình trạng phần cứng sơ bộ (Hardware Checklist)
    hw_camera VARCHAR(50) DEFAULT 'Bình thường', -- Mờ / Tịt / Bình thường
    hw_mic VARCHAR(50) DEFAULT 'Bình thường', -- Rè / Tịt / Bình thường
    hw_speaker VARCHAR(50) DEFAULT 'Bình thường', -- Rè / Tịt / Bình thường
    hw_keyboard VARCHAR(50) DEFAULT 'Bình thường', -- Liệt / Tịt / Bình thường
    hw_touchpad VARCHAR(50) DEFAULT 'Bình thường', -- Tịt / Lag / Bình thường
    hw_battery VARCHAR(50) DEFAULT 'Bình thường', -- Sức khỏe / Dung lượng / Phồng
    hw_screen VARCHAR(50) DEFAULT 'Bình thường', -- Tịt / Đốm / Trầy / Sọc / Mờ / Bể
    
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

-- 3. Bảng Kho Dịch Vụ, Linh Kiện & Máy Cũ (inventory)
CREATE TABLE inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(255) NOT NULL,
    item_type VARCHAR(50) NOT NULL, -- 'Dịch vụ', 'Linh kiện', 'Máy cũ'
    price DECIMAL(10, 2) NOT NULL,
    warranty_months INT DEFAULT 0, -- Thời gian bảo hành (tháng)
    stock_quantity INT DEFAULT 0,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Bảng Phiếu Nhận Máy / Nhiệm Vụ (service_tickets)
-- Quản lý To-do list, tiến độ và báo giá
CREATE TABLE service_tickets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    device_id INT NOT NULL,
    
    reported_issue TEXT NOT NULL, -- Lỗi khách báo
    created_by VARCHAR(50), -- Người lên đơn
    assigned_tech VARCHAR(50), -- Kỹ thuật viên thực hiện
    
    service_location VARCHAR(100) DEFAULT 'Tại tiệm', -- Thời gian + địa điểm (nếu làm tận nhà)
    appointment_time DATETIME, 
    
    status VARCHAR(50) DEFAULT 'Đang xử lý', -- Đang xử lý, Chờ linh kiện, Đã xong, Đã giao
    total_quoted_price DECIMAL(10, 2) DEFAULT 0, -- Chốt giá tổng
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (device_id) REFERENCES devices(id)
);

-- 5. Bảng Chi Tiết Đơn (ticket_items)
-- Lưu lại đơn này đã xài những linh kiện/dịch vụ gì (để tính tổng tiền và bảo hành)
CREATE TABLE ticket_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ticket_id INT NOT NULL,
    inventory_id INT NOT NULL,
    quantity INT DEFAULT 1,
    sale_price DECIMAL(10, 2) NOT NULL,
    warranty_months INT DEFAULT 0,
    
    FOREIGN KEY (ticket_id) REFERENCES service_tickets(id) ON DELETE CASCADE,
    FOREIGN KEY (inventory_id) REFERENCES inventory(id)
);

-- 6. Bảng Lịch Sử Bảo Hành (warranty_logs)
-- Theo dõi số lần khách quay lại hỗ trợ
CREATE TABLE warranty_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ticket_id INT NOT NULL,
    handled_by VARCHAR(50) NOT NULL, -- KTV hỗ trợ
    issue_description TEXT NOT NULL, -- Lỗi bảo hành
    support_count INT DEFAULT 1, -- Tính số lần hỗ trợ
    handled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (ticket_id) REFERENCES service_tickets(id) ON DELETE CASCADE
);

-- 7. Bảng Hình Ảnh & File Đính Kèm (attachments)
-- Lưu ảnh máy khách, ảnh hóa đơn, ảnh linh kiện
CREATE TABLE attachments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reference_id INT NOT NULL, -- ID của ticket, hoặc ID của inventory
    reference_type VARCHAR(50) NOT NULL, -- 'ticket' (phiếu sửa), 'inventory' (máy cũ/linh kiện)
    file_path VARCHAR(255) NOT NULL, -- Đường dẫn file lưu trên server (VD: /storage/images/...)
    upload_type VARCHAR(50), -- 'Hóa đơn', 'Ảnh máy khách', 'Ảnh sản phẩm'
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Bảng Kho Phần Mềm (software_apps)
-- Dành cho server lưu app crack
CREATE TABLE software_apps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    app_name VARCHAR(255) NOT NULL,
    file_size VARCHAR(50),
    category VARCHAR(50),
    file_path VARCHAR(255) NOT NULL, -- Đường dẫn tới /storage/apps/
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Bảng Cẩm Nang Lỗi & Quy Trình (knowledge_base)
CREATE TABLE knowledge_base (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    issue_type VARCHAR(100),
    solution_content TEXT NOT NULL,
    created_by VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);