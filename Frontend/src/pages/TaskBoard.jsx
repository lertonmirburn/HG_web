
// =====================================================================
// PAGE: Tiến độ (To-do) - Tương đương: frontend/src/pages/TaskBoard.jsx
// =====================================================================
// Đặt ở dòng 1 của TaskBoard.jsx
import React, { useState, useEffect } from 'react';
import apiService from '../services/api'; // Import file gọi API của bạn vào đây

const TaskBoardPage = () => {
  const [tasks, setTasks] = useState([]);
  useEffect(() => { apiService.getTasks().then(setTasks); }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map(task => (
          <div key={task.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:border-amber-400 transition-colors cursor-pointer">
            <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500">MÃ: HG-{task.ticket_id}</span>
              <span className="px-2 py-1 text-[10px] font-extrabold rounded-full uppercase bg-amber-100 text-amber-800">{task.status}</span>
            </div>
            <div className="p-5 space-y-3">
              <div><p className="text-[10px] text-slate-400 font-bold uppercase">Khách</p><h4 className="font-bold text-sm text-slate-900">{task.customer_name}</h4></div>
              <div><p className="text-[10px] text-slate-400 font-bold uppercase">Máy & Lỗi</p><p className="text-xs font-bold text-blue-600">{task.device_category} {task.brand}</p><p className="text-xs text-slate-700 mt-1 line-clamp-2">{task.reported_issue}</p></div>
              <div className="border-t pt-3 flex justify-between items-center text-xs">
                <span className="text-slate-500">KTV: <span className="font-bold">{task.assigned_tech}</span></span>
                <span className="font-black text-amber-600">{(task.total_quoted_price).toLocaleString()}đ</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TaskBoardPage;
