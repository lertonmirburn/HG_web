-- ========================================================================
-- HỆ THỐNG QUẢN LÝ THIẾT BỊ ĐIỆN TỬ - HGCOMPUTER
-- RDBMS: MySQL / MariaDB (Tối ưu cho XAMPP & PHP)
-- Architecture: Normalized Class Table Inheritance
-- Hỗ trợ Tiếng Việt 100% (utf8mb4)
-- ========================================================================

CREATE DATABASE IF NOT EXISTS hgcomputer_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hgcomputer_db;

-- ========================================================================
-- 1. LOOKUP TABLES (Bảng từ điển dữ liệu)
-- ========================================================================

CREATE TABLE Categories (
    CategoryID INT AUTO_INCREMENT PRIMARY KEY,
    CategoryName VARCHAR(100) NOT NULL UNIQUE,
    Description VARCHAR(255)
);
-- VD: 'Laptop', 'PC', 'Monitor', 'Keyboard', 'Mouse'

CREATE TABLE DeviceStatuses (
    StatusID INT AUTO_INCREMENT PRIMARY KEY,
    StatusName VARCHAR(50) NOT NULL UNIQUE,
    Description VARCHAR(255)
);
-- VD: 'In Stock' (Trong kho), 'Received for Repair' (Đang nhận sửa)

CREATE TABLE RepairStatuses (
    StatusID INT AUTO_INCREMENT PRIMARY KEY,
    StatusName VARCHAR(50) NOT NULL UNIQUE,
    Description VARCHAR(255)
);
-- VD: 'Pending' (Chờ), 'Diagnosing' (Đang kiểm tra), 'Repaired' (Đã xong)

CREATE TABLE TransactionTypes (
    TransactionTypeID INT AUTO_INCREMENT PRIMARY KEY,
    TypeName VARCHAR(50) NOT NULL UNIQUE
);
-- VD: 'Import' (Nhập hàng), 'Export' (Bán hàng)

-- ========================================================================
-- 2. PEOPLE & ENTITIES (Khách hàng & Nhân viên)
-- ========================================================================

CREATE TABLE Customers (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(150) NOT NULL,
    PhoneNumber VARCHAR(20) NOT NULL UNIQUE,
    Email VARCHAR(100),
    Address TEXT,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Employees (
    EmployeeID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(150) NOT NULL,
    Role VARCHAR(50) NOT NULL, -- VD: 'Technician', 'Admin'
    IsActive BOOLEAN DEFAULT TRUE
);

-- ========================================================================
-- 3. CORE DEVICE TABLE (Bảng thiết bị gốc - Super-type)
-- ========================================================================

CREATE TABLE Devices (
    DeviceID INT AUTO_INCREMENT PRIMARY KEY,
    CategoryID INT NOT NULL,
    StatusID INT NOT NULL,
    
    -- Nếu OwnerCustomerID = NULL -> Hàng của tiệm. Có ID -> Máy của khách.
    OwnerCustomerID INT NULL,
    
    Name VARCHAR(255) NOT NULL,
    Brand VARCHAR(100) NOT NULL,
    Model VARCHAR(100) NOT NULL,
    SerialNumber VARCHAR(100) NULL, 
    
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (CategoryID) REFERENCES Categories(CategoryID),
    FOREIGN KEY (StatusID) REFERENCES DeviceStatuses(StatusID),
    FOREIGN KEY (OwnerCustomerID) REFERENCES Customers(CustomerID) ON DELETE SET NULL
);

-- ========================================================================
-- 4. DEVICE SPECIFIC TABLES (Các bảng vệ tinh - Sub-types 1:1)
-- ========================================================================

CREATE TABLE PCs (
    DeviceID INT PRIMARY KEY,
    CPU VARCHAR(100),
    RAM VARCHAR(100),
    Storage VARCHAR(100),
    Motherboard VARCHAR(100),
    PSU VARCHAR(100),
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID) ON DELETE CASCADE
);

CREATE TABLE Laptops (
    DeviceID INT PRIMARY KEY,
    CPU VARCHAR(100),
    RAM VARCHAR(100),
    Storage VARCHAR(100),
    GPU VARCHAR(100),
    ScreenSize VARCHAR(50),
    BatteryStatus VARCHAR(100),
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID) ON DELETE CASCADE
);

CREATE TABLE Monitors (
    DeviceID INT PRIMARY KEY,
    ScreenSize VARCHAR(50),
    Resolution VARCHAR(50),
    RefreshRate VARCHAR(50),
    PanelType VARCHAR(50),
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID) ON DELETE CASCADE
);

CREATE TABLE Keyboards (
    DeviceID INT PRIMARY KEY,
    SwitchType VARCHAR(50),
    Layout VARCHAR(50),
    Connectivity VARCHAR(50),
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID) ON DELETE CASCADE
);

CREATE TABLE Mice (
    DeviceID INT PRIMARY KEY,
    DPI INT,
    SensorType VARCHAR(50),
    Connectivity VARCHAR(50),
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID) ON DELETE CASCADE
);

-- ========================================================================
-- 5. INVENTORY MANAGEMENT (Quản lý kho)
-- ========================================================================

CREATE TABLE Inventories (
    InventoryID INT AUTO_INCREMENT PRIMARY KEY,
    DeviceID INT NOT NULL,
    Quantity INT NOT NULL CHECK (Quantity >= 0),
    StorageLocation VARCHAR(100), -- VD: 'Tủ A1'
    LastUpdated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID) ON DELETE CASCADE
);

CREATE TABLE InventoryTransactions (
    TransactionID INT AUTO_INCREMENT PRIMARY KEY,
    DeviceID INT NOT NULL,
    TransactionTypeID INT NOT NULL,
    EmployeeID INT NOT NULL,
    Quantity INT NOT NULL,
    TransactionDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Notes TEXT,
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID),
    FOREIGN KEY (TransactionTypeID) REFERENCES TransactionTypes(TransactionTypeID),
    FOREIGN KEY (EmployeeID) REFERENCES Employees(EmployeeID)
);

-- ========================================================================
-- 6. REPAIR MANAGEMENT (Quản lý sửa chữa)
-- ========================================================================

CREATE TABLE Repairs (
    RepairID INT AUTO_INCREMENT PRIMARY KEY,
    DeviceID INT NOT NULL,
    CustomerID INT NOT NULL,
    TechnicianID INT NULL,
    RepairStatusID INT NOT NULL,
    
    IssueDescription TEXT NOT NULL,
    Diagnosis TEXT,
    Solution TEXT,
    
    EstimatedCost DECIMAL(10,2),
    ActualCost DECIMAL(10,2),
    
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CompletedAt TIMESTAMP NULL,
    
    FOREIGN KEY (DeviceID) REFERENCES Devices(DeviceID),
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID),
    FOREIGN KEY (TechnicianID) REFERENCES Employees(EmployeeID),
    FOREIGN KEY (RepairStatusID) REFERENCES RepairStatuses(StatusID)
);

-- ========================================================================
-- 7. INDEXES (Tối ưu hóa tốc độ tìm kiếm)
-- ========================================================================
CREATE INDEX idx_customers_phone ON Customers(PhoneNumber);
CREATE INDEX idx_devices_serial ON Devices(SerialNumber);
CREATE INDEX idx_repairs_status ON Repairs(RepairStatusID);