import React, { useState } from 'react';
import { RecentSale, IngredientItem } from '../types';

interface DashboardViewProps {
  recentSales: RecentSale[];
  onAddQuickSale: (sale: Omit<RecentSale, 'id' | 'time'>) => void;
  onNavigateToInventory: () => void;
  lowStockItems: IngredientItem[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  recentSales,
  onAddQuickSale,
  onNavigateToInventory,
  lowStockItems,
}) => {
  const [showAllSalesModal, setShowAllSalesModal] = useState(false);
  const [showQuickSaleModal, setShowQuickSaleModal] = useState(false);

  // Form states for Quick Sale
  const [quickItemName, setQuickItemName] = useState('');
  const [quickCategory, setQuickCategory] = useState('เค้ก');
  const [quickQuantity, setQuickQuantity] = useState('1 ชิ้น');
  const [quickAmount, setQuickAmount] = useState('120');
  const [quickProfit, setQuickProfit] = useState('35');

  // Calculate dynamic summary stats
  const totalSalesRevenue = recentSales.reduce((acc, curr) => acc + curr.amount, 48200);
  const totalSalesProfit = recentSales.reduce((acc, curr) => acc + curr.profit, 12450);

  const handleQuickSaleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickItemName.trim()) return;

    let icon = 'bakery_dining';
    if (quickCategory === 'เค้ก') icon = 'cake';
    if (quickCategory === 'เครื่องดื่ม') icon = 'coffee';
    if (quickCategory === 'คุกกี้') icon = 'cookie';

    onAddQuickSale({
      itemName: quickItemName.trim(),
      category: quickCategory,
      quantityStr: quickQuantity,
      amount: parseFloat(quickAmount) || 100,
      profit: parseFloat(quickProfit) || 30,
      icon,
    });

    setQuickItemName('');
    setShowQuickSaleModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Summary Bento Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* Total Profit */}
        <div className="col-span-2 md:col-span-1 bg-[#00a572] text-white rounded-2xl p-5 card-shadow flex flex-col justify-between min-h-[140px] border border-emerald-600/30">
          <div className="flex justify-between items-start">
            <span className="text-emerald-100 font-semibold text-xs tracking-wider uppercase">กำไรสุทธิ</span>
            <span className="material-symbols-outlined text-emerald-100 fill-1 text-xl">trending_up</span>
          </div>
          <div>
            <div className="font-bold text-2xl sm:text-3xl text-white tracking-tight">
              ฿{totalSalesProfit.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-emerald-100 text-xs mt-1">
              <span className="font-semibold">+12.5%</span>
              <span className="material-symbols-outlined text-xs">arrow_upward</span>
              <span className="text-emerald-200">จากเมื่อวาน</span>
            </div>
          </div>
        </div>

        {/* Revenue */}
        <div className="bg-white rounded-2xl p-5 card-shadow border border-slate-100 flex flex-col justify-between">
          <span className="text-slate-500 font-semibold text-xs tracking-wider uppercase">รายได้รวม</span>
          <div>
            <div className="text-[#8d4b00] font-bold text-2xl sm:text-3xl tracking-tight">
              ฿{totalSalesRevenue.toLocaleString()}
            </div>
            <div className="text-slate-400 text-xs mt-1 font-medium">245 ออเดอร์</div>
          </div>
        </div>

        {/* Total Cost */}
        <div className="bg-white rounded-2xl p-5 card-shadow border border-slate-100 flex flex-col justify-between">
          <span className="text-slate-500 font-semibold text-xs tracking-wider uppercase">ต้นทุนรวม</span>
          <div>
            <div className="text-slate-800 font-bold text-2xl sm:text-3xl tracking-tight">฿35,750</div>
            <div className="w-full bg-amber-100 h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-[#8d4b00] h-full w-[74%] rounded-full transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics & Sales Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profit Margin Circular Chart */}
        <div className="bg-white rounded-2xl p-6 card-shadow border border-slate-100 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-2">
            <h2 className="font-semibold text-lg text-[#8d4b00]">สัดส่วนกำไรรายวัน</h2>
            <span className="material-symbols-outlined text-slate-400 text-lg cursor-pointer hover:text-slate-600" title="คำนวณจากยอดขายและต้นทุนวัตถุดิบวันนี้">info</span>
          </div>

          <div className="relative w-full flex justify-center py-4">
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 36 36">
              {/* Background circle */}
              <path
                className="text-slate-100 stroke-current"
                strokeWidth="3.8"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              {/* Cost portion */}
              <path
                className="text-amber-200 stroke-current"
                strokeWidth="3.2"
                strokeDasharray="74, 100"
                strokeLinecap="round"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              {/* Profit portion */}
              <path
                className="text-[#00a572] stroke-current"
                strokeWidth="3.8"
                strokeDasharray="26, 100"
                strokeLinecap="round"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-bold text-3xl text-[#006c49]">25.8%</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">กำไรขั้นต้น</span>
            </div>
          </div>

          <div className="grid grid-cols-2 w-full gap-4 mt-2 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-3 h-3 rounded-full bg-[#00a572]"></div>
              <span className="text-xs font-medium text-slate-600">กำไรสุทธิ (25.8%)</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <div className="w-3 h-3 rounded-full bg-amber-200"></div>
              <span className="text-xs font-medium text-slate-600">ต้นทุนวัตถุดิบ (74.2%)</span>
            </div>
          </div>
        </div>

        {/* Recent Sales List */}
        <div className="bg-white rounded-2xl p-6 card-shadow border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="w-full flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg text-[#8d4b00]">รายการขายล่าสุด</h2>
              <button 
                onClick={() => setShowAllSalesModal(true)}
                className="text-[#8d4b00] font-semibold text-xs flex items-center hover:underline cursor-pointer"
              >
                ดูทั้งหมด <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>

            <div className="space-y-3">
              {recentSales.slice(0, 3).map((sale) => (
                <div 
                  key={sale.id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-amber-50/50 transition-colors border border-slate-100/80"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-amber-100/70 flex items-center justify-center text-[#8d4b00]">
                      <span className="material-symbols-outlined text-2xl">{sale.icon}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800 text-sm">{sale.itemName}</div>
                      <div className="text-xs text-slate-500">{sale.time} • {sale.quantityStr}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[#8d4b00] text-sm">฿{sale.amount}</div>
                    <div className="text-[10px] font-semibold text-[#006c49] bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-0.5">
                      กำไร ฿{sale.profit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowQuickSaleModal(true)}
            className="w-full mt-4 py-3 bg-[#D97706] hover:bg-[#8d4b00] text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-98"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            บันทึกการขายด่วน
          </button>
        </div>
      </section>

      {/* Low Stock Warning Card */}
      <section className="bg-amber-500/10 rounded-2xl p-5 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 card-shadow">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-amber-500/20 flex items-center justify-center text-[#8d4b00] shrink-0">
            <span className="material-symbols-outlined text-2xl">warning</span>
          </div>
          <div>
            <div className="font-bold text-slate-800 text-sm sm:text-base">วัตถุดิบใกล้หมด!</div>
            <p className="text-xs text-slate-600 mt-0.5">
              {lowStockItems.length > 0
                ? `${lowStockItems.map(i => i.name).join(', ')} เหลือต่ำกว่า 15% ของสต็อก`
                : 'เนยจืด และ แป้งอเนกประสงค์ เหลือต่ำกว่า 15% ของสต็อก'}
            </p>
          </div>
        </div>
        <button 
          onClick={onNavigateToInventory}
          className="bg-[#8d4b00] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-xs hover:bg-amber-900 active:scale-95 transition-all self-end sm:self-center shrink-0 cursor-pointer"
        >
          สั่งซื้อเลย
        </button>
      </section>

      {/* Quick Sale Floating Action Button (FAB) */}
      <button 
        onClick={() => setShowQuickSaleModal(true)}
        className="fixed bottom-24 right-4 z-30 bg-[#D97706] hover:bg-[#8d4b00] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 group cursor-pointer"
        title="ขายด่วน"
      >
        <span className="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform duration-300">add</span>
        <div className="absolute right-16 bg-[#8d4b00] text-white px-3 py-1.5 rounded-xl text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md">
          ขายด่วน
        </div>
      </button>

      {/* All Recent Sales Modal */}
      {showAllSalesModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 card-shadow border border-slate-100 relative max-h-[85vh] flex flex-col animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-lg text-[#8d4b00] flex items-center gap-2">
                <span className="material-symbols-outlined">receipt_long</span>
                รายการขายทั้งหมด
              </h3>
              <button 
                onClick={() => setShowAllSalesModal(false)}
                className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {recentSales.map((sale) => (
                <div key={sale.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-[#8d4b00]">
                      <span className="material-symbols-outlined">{sale.icon}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{sale.itemName}</p>
                      <p className="text-xs text-slate-500">{sale.time} • หมวดหมู่: {sale.category} • {sale.quantityStr}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-[#8d4b00] text-sm">฿{sale.amount}</span>
                    <span className="block text-[10px] text-[#006c49] font-medium">กำไร ฿{sale.profit}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAllSalesModal(false)}
              className="mt-4 w-full py-2.5 bg-[#8d4b00] text-white rounded-xl text-xs font-semibold"
            >
              ปิด
            </button>
          </div>
        </div>
      )}

      {/* Quick Sale Modal */}
      {showQuickSaleModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 card-shadow border border-slate-100 relative animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-[#8d4b00] flex items-center gap-2">
                <span className="material-symbols-outlined">add_shopping_cart</span>
                บันทึกการขายด่วน
              </h3>
              <button 
                onClick={() => setShowQuickSaleModal(false)}
                className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleQuickSaleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ชื่อสินค้า/เมนู</label>
                <input 
                  type="text" 
                  required
                  placeholder="เช่น บราวนี่อัลมอนด์, ชาไทย" 
                  value={quickItemName}
                  onChange={(e) => setQuickItemName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">หมวดหมู่</label>
                  <select 
                    value={quickCategory}
                    onChange={(e) => setQuickCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  >
                    <option value="เค้ก">เค้ก</option>
                    <option value="ขนมปัง">ขนมปัง</option>
                    <option value="คุกกี้">คุกกี้</option>
                    <option value="พาสทรี">พาสทรี</option>
                    <option value="เครื่องดื่ม">เครื่องดื่ม</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">จำนวน</label>
                  <input 
                    type="text" 
                    value={quickQuantity}
                    onChange={(e) => setQuickQuantity(e.target.value)}
                    placeholder="เช่น 2 ชิ้น" 
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ยอดขาย (บาท)</label>
                  <input 
                    type="number" 
                    required
                    value={quickAmount}
                    onChange={(e) => setQuickAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">กำไรคาดการณ์ (บาท)</label>
                  <input 
                    type="number" 
                    required
                    value={quickProfit}
                    onChange={(e) => setQuickProfit(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowQuickSaleModal(false)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-[#8d4b00] text-white rounded-xl text-xs font-semibold hover:bg-amber-900"
                >
                  บันทึกขาย
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
