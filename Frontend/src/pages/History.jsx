
// =====================================================================
// PAGE: Tra Cứu Khách - Tương đương: frontend/src/pages/History.jsx
// =====================================================================
const HistoryPage = ({ showAlert }) => {
  const [phone, setPhone] = useState('');
  const [data, setData] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await apiService.getCustomerHistory(phone);
    if(res.status === 'success') setData(res.data);
    else { setData(null); showAlert("Không tìm thấy thông tin trên MySQL!"); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <input type="text" placeholder="Tra số điện thoại (Gõ '0901234567' để xem test data)..." className="w-full p-3 pl-10 border border-slate-200 rounded-lg text-sm bg-slate-50 font-bold" value={phone} onChange={e => setPhone(e.target.value)} />
            <Search className="absolute left-3 top-3.5 text-slate-400" size={16} />
          </div>
          <button type="submit" className="px-6 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800">Tìm kiếm</button>
        </form>
      </div>

      {data && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm grid grid-cols-2 gap-4">
            <div><p className="text-[10px] text-slate-400 font-bold uppercase">Họ Tên</p><p className="font-black text-base">{data.profile.full_name}</p></div>
            <div><p className="text-[10px] text-slate-400 font-bold uppercase">Lịch sử thiết bị</p><p className="font-bold text-sm text-blue-600">{data.devices[0].brand} {data.devices[0].model_name}</p></div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-sm font-extrabold text-slate-400 uppercase border-b pb-2">Hồ Sơ Đơn Hàng & Bằng Chứng</h4>
            <div className="p-4 bg-slate-50 border rounded-lg">
              <p className="text-xs font-bold mb-2 text-slate-700">Đơn sửa: {data.service_tickets[0].reported_issue}</p>
              
              {/* KHU VỰC BẰNG CHỨNG (HÌNH ẢNH/VIDEO) */}
              <div className="mt-4 p-4 border border-dashed border-slate-300 rounded-xl bg-white">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-3 flex items-center gap-2"><Upload size={14}/> File Bằng Chứng Giao Dịch (Ảnh/Video)</p>
                <div className="flex gap-3">
                  <div className="w-24 h-24 bg-slate-100 rounded border flex flex-col items-center justify-center text-slate-400 hover:bg-slate-200 cursor-pointer transition">
                    <FileText size={24} className="mb-1" /><span className="text-[10px] font-bold">Hóa đơn cũ</span>
                  </div>
                  <div className="w-24 h-24 bg-slate-100 rounded border flex flex-col items-center justify-center text-slate-400 hover:bg-slate-200 cursor-pointer transition relative group">
                    <Video size={24} className="mb-1 text-red-400" /><span className="text-[10px] font-bold">Video nhận máy</span>
                    <div className="absolute inset-0 bg-black/50 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition"><span className="text-white text-xs font-bold">Phát lại</span></div>
                  </div>
                  <div className="w-24 h-24 border-2 border-dashed border-blue-300 rounded flex flex-col items-center justify-center text-blue-500 hover:bg-blue-50 cursor-pointer transition bg-blue-50/50">
                    <Plus size={24} className="mb-1" /><span className="text-[10px] font-bold">Tải lên file mới</span>
                  </div>
                </div>
              </div>

              {/* Lịch sử bảo hành */}
              {data.warranty_logs.length > 0 && (
                <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded text-xs text-red-800 font-medium flex gap-2 items-start">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <p>Lần bảo hành {data.warranty_logs[0].support_count}: {data.warranty_logs[0].issue_description} (KTV {data.warranty_logs[0].handled_by} xử lý)</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
