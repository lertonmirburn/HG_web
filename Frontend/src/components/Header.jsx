import React from 'react';
import { Clock, User } from 'lucide-react';

const Header = ({ title }) => (
  <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between flex-shrink-0 print:hidden sticky top-0 z-10">
    <h2 className="text-xl font-black text-slate-900">{title}</h2>

    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full flex items-center gap-1">
        <Clock size={14} />
        {new Date().toLocaleDateString('vi-VN')}
      </span>

      <span className="text-xs font-bold px-3 py-1.5 bg-amber-100 text-amber-800 rounded-full flex items-center gap-1 border border-amber-200">
        <User size={14} />
        KTV: HoangLuong
      </span>
    </div>
  </header>
);

export default Header;