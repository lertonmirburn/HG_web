
// =====================================================================
// PAGE: Tiếp Nhận - Tương đương: frontend/src/pages/Reception.jsx
// =====================================================================
import React, { useState } from 'react';
import { Printer, Save } from 'lucide-react';

const ReceptionPage = ({ showAlert }) => {
  const [deviceCat, setDeviceCat] = useState('Laptop');
  
  const handlePrint = (e) => {
    e.preventDefault();
    window.print();
  };

  const handleSave = (e) => {
    e.preventDefault();
    showAlert("Đã gửi API tạo đơn mới vào bảng service_tickets thành công!");
  };

  return (
    <form className="max-w-5xl mx-auto space-y-6 pb-20 print:space-y-4 print:pb-0 print-area">
      {/* Header riêng lúc in */}
      <div className="hidden print:block text-center border-b-2 border-slate-900 pb-4 mb-6">
        <h1 className="text-3xl font-black uppercase">HG COMPUTER</h1>
        <p className="text-sm font-semibold">Hotline: 09xx.xxx.xxx | Hỗ trợ bảo hành & Sửa chữa chuyên nghiệp</p>
        <h2 className="text-2xl font-bold mt-4 underline">PHIẾU TIẾP NHẬN SỬA CHỮA</h2>
      </div>

      {/* CHỌN LOẠI THIẾT BỊ */}
      <div className="bg-gradient-to-r from-amber-50 to-amber-100 p-5 rounded-xl border border-amber-200 shadow-sm flex items-center justify-between gap-4 print:hidden">
        <div>
          <h4 className="font-black text-slate-900 text-sm">PHÂN LOẠI THIẾT BỊ TIẾP NHẬN</h4>
          <p className="text-xs text-slate-600">Giao diện sẽ tự động tối ưu các trường thông số tùy theo thiết bị bạn chọn.</p>
        </div>
        <select value={deviceCat} onChange={e => setDeviceCat(e.target.value)} className="p-3 border-2 border-amber-400 rounded-xl text-sm font-black bg-white text-slate-900 shadow-sm focus:outline-none cursor-pointer">
          <option value="Laptop">Laptop / Máy tính xách tay</option>
          <option value="PC">PC / Máy tính để bàn</option>
          <option value="Monitor">Màn hình (Monitor)</option>
          <option value="Peripheral">Thiết bị ngoại vi (Phím, Chuột...)</option>
          <option value="Cable">Dây cáp kết nối</option>
        </select>
      </div>

      {/* THÔNG TIN KHÁCH */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 print:shadow-none print:border-slate-800">
        <h3 className="text-sm font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <span className="w-2 h-4 bg-amber-500 rounded print:hidden"></span> 1. THÔNG TIN KHÁCH HÀNG
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">SĐT</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50 font-bold" required /></div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Họ Tên</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" required /></div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Địa chỉ</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
        </div>
      </div>

      {/* THÔNG SỐ KỸ THUẬT - ĐỘNG (Dynamic Specs) */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 print:shadow-none print:border-slate-800">
        <h3 className="text-sm font-bold text-slate-900 border-b pb-2 flex items-center gap-2 uppercase">
          <span className="w-2 h-4 bg-amber-500 rounded print:hidden"></span> 2. Cấu hình chi tiết ({deviceCat})
        </h3>
        
        {/* Render thông số chung */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Hãng (Brand)</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Tên Model</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Serial Number</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50 font-mono" /></div>
        </div>

        {/* Render thông số riêng theo loại */}
        {(deviceCat === 'Laptop' || deviceCat === 'PC') && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t pt-4">
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">CPU</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">RAM</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Ổ Cứng</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">VGA</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Mainboard</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
            {deviceCat === 'PC' && <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">PSU (Nguồn)</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>}
          </div>
        )}

        {deviceCat === 'Monitor' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t pt-4">
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Kích thước</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Độ phân giải</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Tần số quét</label><input type="text" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" /></div>
          </div>
        )}
      </div>

      {/* CHECKLIST PHẦN CỨNG - ĐỘNG */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 print:shadow-none print:border-slate-800">
        <h3 className="text-sm font-bold text-slate-900 border-b pb-2 flex items-center gap-2 uppercase">
          <span className="w-2 h-4 bg-amber-500 rounded print:hidden"></span> 3. Đánh giá phần cứng sơ bộ
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          {deviceCat === 'Laptop' && (
            <>
              <div><label className="block text-xs font-bold text-slate-500 mb-1">Camera</label><select className="w-full p-2 border rounded bg-slate-50"><option>Bình thường</option><option>Mờ</option><option>Tịt</option></select></div>
              <div><label className="block text-xs font-bold text-slate-500 mb-1">Touchpad</label><select className="w-full p-2 border rounded bg-slate-50"><option>Bình thường</option><option>Lag</option><option>Tịt</option></select></div>
              <div><label className="block text-xs font-bold text-slate-500 mb-1">Pin (Battery)</label><select className="w-full p-2 border rounded bg-slate-50"><option>Bình thường</option><option>Chai/Yếu</option><option>Phồng</option></select></div>
            </>
          )}

          {(deviceCat === 'Laptop' || deviceCat === 'PC') && (
            <>
              <div><label className="block text-xs font-bold text-slate-500 mb-1">Microphone</label><select className="w-full p-2 border rounded bg-slate-50"><option>Bình thường</option><option>Rè</option><option>Tịt</option></select></div>
              <div><label className="block text-xs font-bold text-slate-500 mb-1">Loa (Speaker)</label><select className="w-full p-2 border rounded bg-slate-50"><option>Bình thường</option><option>Rè</option><option>Tịt</option></select></div>
            </>
          )}
          
          {(deviceCat === 'Laptop' || deviceCat === 'Peripheral') && (
            <div><label className="block text-xs font-bold text-slate-500 mb-1">Bàn phím/Nút bấm</label><select className="w-full p-2 border rounded bg-slate-50"><option>Bình thường</option><option>Liệt phím</option><option>Tịt</option></select></div>
          )}

          {(deviceCat === 'Laptop' || deviceCat === 'PC' || deviceCat === 'Monitor') && (
            <div className="col-span-2"><label className="block text-xs font-bold text-slate-500 mb-1">Màn hình hiển thị</label><select className="w-full p-2 border rounded bg-slate-50"><option>Bình thường</option><option>Trầy</option><option>Đốm/Sọc</option><option>Bể/Tịt</option></select></div>
          )}
        </div>
      </div>

      {/* LỖI BÁO & GIAO DỊCH */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 print:shadow-none print:border-slate-800">
        <h3 className="text-sm font-bold text-slate-900 border-b pb-2 flex items-center gap-2 uppercase">
          <span className="w-2 h-4 bg-amber-500 rounded print:hidden"></span> 4. Chẩn đoán & Lên đơn
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Tình trạng lỗi (Khách báo)</label>
            <textarea className="w-full p-2.5 border rounded-lg text-sm bg-slate-50 h-20" required></textarea>
          </div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Báo giá ước tính (VNĐ)</label><input type="number" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50 font-bold text-amber-600" /></div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Người tạo đơn</label><input type="text" defaultValue="KTV HoangLuong" className="w-full p-2.5 border rounded-lg text-sm bg-slate-50" readOnly /></div>
        </div>
      </div>

      <div className="hidden print:grid grid-cols-2 text-center mt-12 pt-8">
        <div><p className="font-extrabold uppercase">Khách Hàng Ký Nhận</p><p className="text-[10px] italic mt-1">(Kiểm tra kỹ cấu hình & ngoại hình)</p><div className="h-20"></div><p>.......................................</p></div>
        <div><p className="font-extrabold uppercase">Kỹ Thuật Viên</p><p className="text-[10px] italic mt-1">(Xác nhận đã lưu vào MySQL)</p><div className="h-20"></div><p>.......................................</p></div>
      </div>

      <div className="flex justify-end gap-3 print:hidden sticky bottom-4">
        <button onClick={handlePrint} className="px-6 py-3 bg-slate-800 text-white font-bold rounded-xl flex items-center gap-2 shadow-lg"><Printer size={18}/> In Phiếu (PDF)</button>
        <button onClick={handleSave} className="px-6 py-3 bg-amber-500 text-slate-950 font-black rounded-xl flex items-center gap-2 shadow-lg"><Save size={18}/> Lưu Lên Database</button>
      </div>
    </form>
  );
};
export default ReceptionPage;
