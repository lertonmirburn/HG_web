
// =====================================================================
// COMPONENT: Sidebar - Tương đương: frontend/src/components/Sidebar.jsx
// =====================================================================
import React from 'react';
import { Monitor, Wrench, Package, History, Download, BookOpen } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navs = [
    { id: 'reception', label: 'Tiếp Nhận & Lên Đơn', icon: Monitor, group: 'NGHIỆP VỤ LÕI' },
    { id: 'taskboard', label: 'Tiến Độ Sửa Chữa', icon: Wrench, group: 'NGHIỆP VỤ LÕI' },
    { id: 'inventory', label: 'Kho & Bán Hàng POS', icon: Package, group: 'QUẢN LÝ KHO' },
    { id: 'history', label: 'Hồ Sơ & Lịch Sử Khách', icon: History, group: 'TRA CỨU' },
    { id: 'software', label: 'Kho Tải App Nội Bộ', icon: Download, group: 'TRA CỨU' },
    { id: 'knowledge', label: 'Cẩm Nang Quy Trình', icon: BookOpen, group: 'TRA CỨU' },
  ];

  return (
    <aside className="w-64 bg-slate-950 text-white flex flex-col flex-shrink-0 print:hidden shadow-2xl z-20">
      <div className="p-6 flex items-center gap-3 border-b border-slate-900 bg-slate-900/40">
        <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center font-black text-slate-950 text-xl shadow-lg">HG</div>
        <div>
          <span className="font-black text-lg tracking-wider block text-amber-400">HGCOMPUTER</span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">ERP System v3</span>
        </div>
      </div>
      <nav className="flex-1 py-4 overflow-y-auto">
        {['NGHIỆP VỤ LÕI', 'QUẢN LÝ KHO', 'TRA CỨU'].map(group => (
          <div key={group} className="mb-4">
            <p className="px-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{group}</p>
            {navs.filter(n => n.group === group).map(nav => {
              const Icon = nav.icon;
              return (
                <button key={nav.id} onClick={() => setActiveTab(nav.id)}
                  className={`w-full flex items-center px-5 py-2.5 text-sm font-semibold transition-all ${activeTab === nav.id ? 'bg-amber-500 text-slate-950 border-r-4 border-amber-300' : 'text-slate-300 hover:bg-slate-900 hover:text-white'}`}>
                  <Icon size={18} className="mr-3" /> {nav.label}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-900 bg-slate-900/50">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-bold text-xs text-slate-300">Local XAMPP Server</span>
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
