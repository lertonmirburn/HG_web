// =====================================================================
// TẦNG DỊCH VỤ (API SERVICE) - Kết nối ReactJS với Backend PHP (XAMPP)
// =====================================================================

// Thay đổi đường dẫn này nếu thư mục trên XAMPP của bạn có tên khác
const BASE_URL = 'http://localhost/hgcomputer/backend/api';

const apiService = {
  
  /**
   * 1. LẤY DANH SÁCH KHO LINH KIỆN & DỊCH VỤ
   */
  getInventory: async () => {
    try {
      const response = await fetch(`${BASE_URL}/get_inventory.php`);
      const result = await response.json();
      return result.status === 'success' ? result.data : [];
    } catch (error) {
      console.error("Lỗi lấy dữ liệu kho:", error);
      return [];
    }
  },

  /**
   * 2. LẤY DANH SÁCH TO-DO LIST (BẢNG TIẾN ĐỘ)
   */
  getTasks: async (page = 1, limit = 20) => {
    try {
      const response = await fetch(`${BASE_URL}/get_tasks.php?page=${page}&limit=${limit}`);
      const result = await response.json();
      return result.status === 'success' ? result.data : [];
    } catch (error) {
      console.error("Lỗi lấy To-do list:", error);
      return [];
    }
  },

  /**
   * 3. TRA CỨU LỊCH SỬ KHÁCH HÀNG (THEO SĐT)
   */
  getCustomerHistory: async (phone) => {
    try {
      const response = await fetch(`${BASE_URL}/get_customer.php?phone=${phone}`);
      const result = await response.json();
      return result; // Trả về nguyên cục result để App.jsx check status === 'success' hay 'not_found'
    } catch (error) {
      console.error("Lỗi tra cứu SĐT:", error);
      return { status: 'error', message: 'Không thể kết nối máy chủ' };
    }
  },

  /**
   * 4. LẤY DANH SÁCH PHẦN MỀM SERVER LOCAL
   */
  getSoftware: async () => {
    try {
      const response = await fetch(`${BASE_URL}/get_software.php`);
      const result = await response.json();
      return result.status === 'success' ? result.data : [];
    } catch (error) {
      console.error("Lỗi lấy danh sách App:", error);
      return [];
    }
  },

  /**
   * 5. LÊN ĐƠN SỬA CHỮA / TIẾP NHẬN MỚI
   */
  createTicket: async (ticketData) => {
    try {
      const response = await fetch(`${BASE_URL}/create_ticket.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ticketData)
      });
      return await response.json();
    } catch (error) {
      console.error("Lỗi tạo phiếu mới:", error);
      return { status: 'error', message: 'Mất kết nối máy chủ' };
    }
  },

  /**
   * 6. CẬP NHẬT TRẠNG THÁI TIẾN ĐỘ (Đang xử lý -> Đã xong)
   */
  updateTicketStatus: async (ticketId, status) => {
    try {
      const response = await fetch(`${BASE_URL}/update_ticket.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ticket_id: ticketId, status: status })
      });
      return await response.json();
    } catch (error) {
      console.error("Lỗi cập nhật trạng thái:", error);
      return { status: 'error', message: 'Mất kết nối' };
    }
  },

  /**
   * 7. UPLOAD BẰNG CHỨNG (HÌNH ẢNH / VIDEO)
   */
  uploadEvidence: async (file, referenceId, uploadType = 'Ảnh máy khách') => {
    try {
      // Vì là file nên phải dùng FormData thay vì JSON
      const formData = new FormData();
      formData.append('file', file);
      formData.append('reference_id', referenceId);
      formData.append('upload_type', uploadType);

      const response = await fetch(`${BASE_URL}/upload_file.php`, {
        method: 'POST',
        // Lưu ý: Tuyệt đối không set Content-Type là application/json ở đây, trình duyệt sẽ tự gán multipart/form-data
        body: formData
      });
      return await response.json();
    } catch (error) {
      console.error("Lỗi upload file:", error);
      return { status: 'error', message: 'Lỗi tải file lên máy chủ' };
    }
  }
};

export default apiService;