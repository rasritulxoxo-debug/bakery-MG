import React, { useState } from 'react';
import { CategoryReportItem } from '../types';

interface SalesViewProps {
  categories: CategoryReportItem[];
}

export const SalesView: React.FC<SalesViewProps> = ({ categories }) => {
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);
  const [selectedCategoryModal, setSelectedCategoryModal] = useState<CategoryReportItem | null>(null);

  const months = ['ตุลาคม 2023', 'พฤศจิกายน 2023', 'ธันวาคม 2023', 'มกราคม 2024'];

  const handlePrevMonth = () => {
    setSelectedMonthIndex((prev) => (prev > 0 ? prev - 1 : months.length - 1));
  };

  const handleNextMonth = () => {
    setSelectedMonthIndex((prev) => (prev < months.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Month Selector Section */}
      <section className="flex items-center justify-between bg-white p-4 rounded-2xl card-shadow border border-slate-100">
        <button 
          onClick={handlePrevMonth}
          className="p-2 hover:bg-amber-100/60 rounded-xl transition-colors text-[#8d4b00] active:scale-95 cursor-pointer"
          title="เดือนก่อนหน้า"
        >
          <span className="material-symbols-outlined text-xl">chevron_left</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-xs text-slate-500 font-medium">ประจำเดือน</span>
          <span className="text-lg font-bold text-slate-900">{months[selectedMonthIndex]}</span>
        </div>
        <button 
          onClick={handleNextMonth}
          className="p-2 hover:bg-amber-100/60 rounded-xl transition-colors text-[#8d4b00] active:scale-95 cursor-pointer"
          title="เดือนถัดไป"
        >
          <span className="material-symbols-outlined text-xl">chevron_right</span>
        </button>
      </section>

      {/* Summary Cards Bento Layout */}
      <section className="grid grid-cols-2 gap-4">
        {/* Total Sales */}
        <div className="bg-white p-4 rounded-2xl card-shadow border border-slate-100 flex flex-col justify-between h-32">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#8d4b00] fill-1 text-xl">payments</span>
            <span className="text-xs font-semibold text-slate-500">ยอดขายรวม</span>
          </div>
          <div>
            <div className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">฿124,500</div>
            <div className="flex items-center gap-1 text-[#006c49] text-xs mt-0.5">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span className="font-semibold">+12.5%</span>
            </div>
          </div>
        </div>

        {/* Gross Profit Margin */}
        <div className="bg-white p-4 rounded-2xl card-shadow border border-slate-100 flex flex-col justify-between h-32">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006c49] fill-1 text-xl">analytics</span>
            <span className="text-xs font-semibold text-slate-500">กำไรขั้นต้น</span>
          </div>
          <div>
            <div className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">42.8%</div>
            <div className="flex items-center gap-1 text-[#006c49] text-xs mt-0.5">
              <span className="material-symbols-outlined text-sm">check_circle</span>
              <span className="font-semibold">สูงกว่าเป้าหมาย</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sales Distribution Chart Area */}
      <section className="bg-white p-6 rounded-2xl card-shadow border border-slate-100 h-64 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-base text-slate-800">สัดส่วนยอดขาย</h3>
          <span className="text-xs font-medium text-slate-500">ตามหมวดหมู่</span>
        </div>

        <div className="flex-grow flex items-end justify-around gap-3 px-2 pt-4">
          {/* Simple Animated Bar Chart */}
          {categories.map((cat, idx) => {
            const heights = ['85%', '60%', '100%', '45%', '30%'];
            const isHighest = idx === 2; // Cookies
            return (
              <div 
                key={cat.id} 
                onClick={() => setSelectedCategoryModal(cat)}
                className="w-full flex flex-col items-center gap-2 group cursor-pointer h-full justify-end"
              >
                <div 
                  className={`w-full rounded-t-lg transition-all duration-300 ${
                    isHighest 
                      ? 'bg-[#8d4b00] group-hover:brightness-110 shadow-sm' 
                      : 'bg-amber-800/20 group-hover:bg-[#8d4b00]/40'
                  }`} 
                  style={{ height: heights[idx % heights.length] }}
                ></div>
                <span className="text-xs font-medium text-slate-600 truncate max-w-full">
                  {cat.categoryName.split('')[0] === 'เ' ? cat.categoryName.substring(0, 4) : cat.categoryName.split('')[0] === 'ข' ? 'ขนมปัง' : cat.categoryName}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Category Detailed List */}
      <section className="space-y-4">
        <h3 className="font-bold text-base text-slate-900 px-1">รายละเอียดรายหมวดหมู่</h3>

        {categories.map((cat) => (
          <div 
            key={cat.id}
            className="bg-white p-5 rounded-2xl card-shadow border border-slate-100 relative group overflow-hidden transition-all hover:border-amber-200"
          >
            <div className="absolute top-0 right-0 p-3">
              <div className="bg-emerald-50 text-[#006c49] border border-emerald-100 px-3 py-1 rounded-full font-bold text-xs">
                Margin {cat.marginPercent}%
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100/70 flex items-center justify-center text-[#8d4b00] shrink-0">
                <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">{cat.categoryName}</h4>
                <p className="text-xs text-slate-500">{cat.itemCount} รายการสินค้า</p>
              </div>
            </div>

            <div className="flex justify-between items-end mb-2">
              <div className="font-bold text-2xl text-slate-900">฿{cat.totalSales.toLocaleString()}</div>
              <span className="text-xs font-semibold text-slate-500">{cat.sharePercent}% ของยอดขายรวม</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div 
                className="h-full bg-[#8d4b00] rounded-full transition-all duration-700" 
                style={{ width: `${cat.sharePercent}%` }}
              ></div>
            </div>

            <button 
              onClick={() => setSelectedCategoryModal(cat)}
              className="w-full py-3 border border-slate-200 hover:border-[#8d4b00] text-[#8d4b00] font-bold text-xs rounded-xl hover:bg-amber-50 transition-colors active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
            >
              ดูรายละเอียดสินค้า 
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        ))}
      </section>

      {/* Category Product Details Modal */}
      {selectedCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 card-shadow border border-slate-100 relative animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-[#8d4b00]">
                  <span className="material-symbols-outlined">{selectedCategoryModal.icon}</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{selectedCategoryModal.categoryName}</h3>
                  <p className="text-xs text-slate-500">Margin {selectedCategoryModal.marginPercent}% • ยอดขายรวม ฿{selectedCategoryModal.totalSales.toLocaleString()}</p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedCategoryModal(null)}
                className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">รายการสินค้าในหมวดหมู่นี้</p>
              
              <div className="divide-y divide-slate-100">
                {selectedCategoryModal.products.map((prod, idx) => (
                  <div key={idx} className="py-3 flex justify-between items-center text-xs sm:text-sm">
                    <div>
                      <p className="font-semibold text-slate-800">{prod.name}</p>
                      <p className="text-xs text-slate-400">ขายได้ {prod.unitsSold} ชิ้น</p>
                    </div>
                    <span className="font-bold text-[#8d4b00] text-sm">฿{prod.sales.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedCategoryModal(null)}
              className="mt-6 w-full py-2.5 bg-[#8d4b00] text-white rounded-xl text-xs font-semibold hover:bg-amber-900 transition-colors"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
