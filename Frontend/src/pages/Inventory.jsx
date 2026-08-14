
// =====================================================================
// PAGE: Kho & POS - Tương đương: frontend/src/pages/Inventory.jsx
// =====================================================================
const InventoryPage = () => {
  const [items, setItems] = useState([]);
  useEffect(() => { apiService.getInventory().then(setItems); }, []);

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map(item => (
        <div key={item.id} className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="h-10 bg-slate-100 flex items-center px-4 justify-between border-b">
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-700">{item.item_type}</span>
            <span className="text-[10px] font-bold text-slate-500">BH: {item.warranty_months} Th</span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <h4 className="font-bold text-slate-900 text-sm mb-4">{item.item_name}</h4>
            <div className="flex justify-between items-end border-t pt-3">
              <span className="text-lg font-black text-amber-600">{(item.price).toLocaleString()}đ</span>
              <span className="text-xs font-bold text-slate-500">Tồn: {item.stock_quantity}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
