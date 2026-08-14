// Đặt ở dòng 1 của App.jsx
import React, { useState, useEffect } from 'react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Reception from './pages/Reception';
// import History from './pages/History';
// import Inventory from './pages/Inventory';
import TaskBoard from './pages/TaskBoard';
// import SoftwareVault from './pages/SoftwareVault';
// import KnowledgeBase from './pages/KnowledgeBase';



// ... import các trang khác ...

import { 
  Monitor, 
  Wrench, 
  Package, 
  Download, 
  BookOpen, 
  Printer, 
  Save, 
  Search, 
  Clock, 
  User, 
  Plus, 
  FileText, 
  Phone, 
  AlertTriangle,
  Upload,
  Info,
  Cpu,
  Link2,
  Video,
  Image as ImageIcon
} from 'lucide-react';
// =====================================================================
// COMPONENT: App (Root) - Tương đương: frontend/src/App.jsx
// Nơi gộp tất cả các mảnh lại thành SPA (Single Page Application)
// =====================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('reception');
  const [alertMsg, setAlertMsg] = useState('');

  const triggerAlert = (msg) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(''), 3000);
  };

  const getPageTitle = () => {
    const titles = {
      reception: 'Tiếp Nhận & Đánh Giá Phần Cứng Sơ Bộ',
      taskboard: 'Bảng Theo Dõi Nhiệm Vụ (To-Do List)',
      inventory: 'Kho Linh Kiện, Dịch Vụ & Máy Cũ',
      history: 'Tra Cứu Thông Tin Khách Hàng',
      software: 'Server Lưu Trữ Phần Mềm Crack',
      knowledge: 'Cẩm Nang Xử Lý Lỗi Tiệm'
    };
    return titles[activeTab] || 'Quản Lý';
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-100 print:bg-white print:overflow-visible relative">
        <Header title={getPageTitle()} />
        
        {alertMsg && (
          <div className="absolute top-20 right-8 p-4 bg-slate-900 text-white rounded-lg shadow-2xl flex items-center gap-3 border-l-4 border-amber-500 animate-bounce z-50">
            <Info className="text-amber-400" size={20} />
            <span className="font-medium text-sm">{alertMsg}</span>
          </div>
        )}

        <main className="flex-1 p-8 overflow-y-auto print:p-0 print:overflow-visible">
          {activeTab === 'reception' && <Reception showAlert={triggerAlert} />}
          {activeTab === 'taskboard' && <TaskBoard />}
          {activeTab === 'inventory' && <Inventory />}
          {activeTab === 'history' && <History showAlert={triggerAlert} />}
          {activeTab === 'software' && (
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center py-20">
              <Download size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Thư mục Local App Server</h3>
              <p className="text-sm text-slate-500">Module này sẽ tự động quét thư mục `C:/xampp/htdocs/hgcomputer/storage/apps` để lấy link tải tốc độ cao qua LAN khi kết nối với file `get_software.php`.</p>
            </div>
          )}
          {activeTab === 'knowledgeBase' && (
             <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center py-20">
              <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-xl font-bold text-slate-900">Cẩm Nang Kỹ Thuật Nội Bộ</h3>
              <p className="text-sm text-slate-500 mt-2">Tính năng đang được thiết kế. Nơi lưu trữ các sơ đồ mạch và thủ thuật phần cứng.</p>
            </div>
          )}
        </main>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { background: white !important; font-family: 'Times New Roman', Times, serif; }
          .print-area { visibility: visible; width: 100%; max-width: 100%; border: none !important; box-shadow: none !important; }
          input, select, textarea { border: none !important; background: transparent !important; padding: 0 !important; font-weight: bold !important; appearance: none; -webkit-appearance: none; }
          input::placeholder, textarea::placeholder { color: transparent !important; }
        }
      `}} />
    </div>
  );
}