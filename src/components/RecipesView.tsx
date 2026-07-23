import React, { useState } from 'react';
import { RecipeIngredient, RecipeOverhead } from '../types';

interface RecipesViewProps {
  recipeIngredients: RecipeIngredient[];
  recipeOverheads: RecipeOverhead[];
  onAddRecipeIngredient: (item: Omit<RecipeIngredient, 'id'>) => void;
  onRemoveRecipeIngredient: (id: string) => void;
}

export const RecipesView: React.FC<RecipesViewProps> = ({
  recipeIngredients,
  recipeOverheads,
  onAddRecipeIngredient,
  onRemoveRecipeIngredient,
}) => {
  const [subTab, setSubTab] = useState<'calculator' | 'summary'>('calculator');

  // Calculator State
  const [sellingPrice, setSellingPrice] = useState<number>(15.00);
  const [batchOutputPcs, setBatchOutputPcs] = useState<number>(10);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Modal for adding ingredient to recipe calculator
  const [showAddIngModal, setShowAddIngModal] = useState(false);
  const [newIngName, setNewIngName] = useState('');
  const [newIngQty, setNewIngQty] = useState('100g');
  const [newIngCostStr, setNewIngCostStr] = useState('0.05/g');
  const [newIngTotalCost, setNewIngTotalCost] = useState('10.00');

  // Calculations
  const ingredientTotalCost = recipeIngredients.reduce((acc, curr) => acc + curr.totalCost, 0);
  const overheadTotalCost = recipeOverheads.reduce((acc, curr) => acc + curr.cost, 0);
  const totalBatchCost = ingredientTotalCost + overheadTotalCost;
  const costPerPiece = batchOutputPcs > 0 ? totalBatchCost / batchOutputPcs : 0;

  const profitPerPiece = sellingPrice - costPerPiece;
  const profitMarginPercent = sellingPrice > 0 ? (profitPerPiece / sellingPrice) * 100 : 0;
  const costPercent = 100 - profitMarginPercent;

  const handleSaveRecipeAnalysis = () => {
    setSaveSuccessMsg('บันทึกการวิเคราะห์สูตรบัตช์คุกกี้เรียบร้อยแล้ว');
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const handleAddIngredientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIngName.trim()) return;

    onAddRecipeIngredient({
      name: newIngName.trim(),
      quantity: newIngQty,
      costPerUnitStr: newIngCostStr,
      totalCost: parseFloat(newIngTotalCost) || 5.00,
    });

    setNewIngName('');
    setShowAddIngModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Sub-tab Navigation Switcher */}
      <div className="flex bg-amber-100/60 p-1 rounded-2xl max-w-md mx-auto border border-amber-200/50">
        <button
          onClick={() => setSubTab('calculator')}
          className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            subTab === 'calculator'
              ? 'bg-[#8d4b00] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-lg">calculate</span>
          คำนวณต้นทุนสูตร
        </button>
        <button
          onClick={() => setSubTab('summary')}
          className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            subTab === 'summary'
              ? 'bg-[#8d4b00] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-lg">analytics</span>
          สรุปต้นทุนและกำไร
        </button>
      </div>

      {saveSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-[#006c49] p-4 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in slide-in-from-top-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          {saveSuccessMsg}
        </div>
      )}

      {/* VIEW 1: RECIPE COSTING CALCULATOR */}
      {subTab === 'calculator' && (
        <div className="space-y-6">
          {/* Header & Recipe Card */}
          <div>
            <div className="flex items-center gap-2 text-[#8d4b00] mb-1">
              <span className="material-symbols-outlined text-lg">calculate</span>
              <span className="text-xs font-bold tracking-wider uppercase">การวิเคราะห์ต้นทุน</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">คำนวณต้นทุนสูตร</h2>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex items-center justify-between">
              <div>
                <p className="font-bold text-lg text-[#8d4b00]">บัตช์คุกกี้</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <span>ผลผลิต:</span>
                  <input 
                    type="number" 
                    value={batchOutputPcs}
                    onChange={(e) => setBatchOutputPcs(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 px-2 py-0.5 border border-slate-200 rounded text-center text-xs font-semibold text-slate-800"
                  />
                  <span>ชิ้น</span>
                </div>
              </div>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[#006c49] font-semibold text-xs border border-emerald-100">
                สูตรที่ใช้งานอยู่
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Ingredients & Overhead */}
            <div className="lg:col-span-2 space-y-6">
              {/* Ingredients Table */}
              <section className="bg-white rounded-2xl card-shadow border border-slate-200 overflow-hidden">
                <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                  <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#8d4b00]">inventory_2</span> 
                    วัตถุดิบที่ใช้
                  </h3>
                  <button 
                    onClick={() => setShowAddIngModal(true)}
                    className="text-[#8d4b00] font-semibold text-xs hover:underline transition-all cursor-pointer"
                  >
                    + เพิ่มวัตถุดิบ
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-white border-b border-slate-100 text-slate-500">
                        <th className="px-5 py-3 font-semibold">รายการ</th>
                        <th className="px-5 py-3 font-semibold text-right">ปริมาณ</th>
                        <th className="px-5 py-3 font-semibold text-right">ต้นทุน/หน่วย</th>
                        <th className="px-5 py-3 font-semibold text-right">รวม</th>
                        <th className="px-3 py-3 text-center"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recipeIngredients.map((item) => (
                        <tr key={item.id} className="hover:bg-amber-50/20 transition-colors">
                          <td className="px-5 py-3.5 font-medium text-slate-800">{item.name}</td>
                          <td className="px-5 py-3.5 text-right text-slate-600">{item.quantity}</td>
                          <td className="px-5 py-3.5 text-right text-slate-500">{item.costPerUnitStr}</td>
                          <td className="px-5 py-3.5 text-right font-bold text-[#8d4b00]">
                            {item.totalCost.toFixed(2)} THB
                          </td>
                          <td className="px-3 py-3.5 text-center">
                            {recipeIngredients.length > 1 && (
                              <button 
                                onClick={() => onRemoveRecipeIngredient(item.id)}
                                className="text-slate-300 hover:text-red-500 transition-colors"
                                title="ลบรายการ"
                              >
                                <span className="material-symbols-outlined text-base">delete</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Overhead Expenses */}
              <section className="bg-white rounded-2xl card-shadow border border-slate-200 p-5">
                <h3 className="font-semibold text-sm text-slate-800 mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#8d4b00]">payments</span> 
                  ค่าใช้จ่ายอื่น ๆ
                </h3>

                <div className="space-y-3.5">
                  {recipeOverheads.map((oh) => (
                    <div key={oh.id} className="flex justify-between items-center text-xs sm:text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-100/60 flex items-center justify-center text-[#8d4b00] shrink-0">
                          <span className="material-symbols-outlined text-lg">{oh.icon}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{oh.name}</p>
                          <p className="text-[11px] text-slate-500">{oh.note}</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-800">{oh.cost.toFixed(2)} THB</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Final Cost Breakdown & Strategy */}
            <div className="space-y-6">
              {/* Final Cost Breakdown Card */}
              <section className="bg-[#8d4b00] text-white rounded-2xl p-6 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="relative z-10">
                  <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-4">สรุปต้นทุนรวม</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs opacity-80">ต้นทุนรวมต่อบัตช์</p>
                      <p className="font-bold text-3xl sm:text-4xl">
                        {totalBatchCost.toFixed(2)} <span className="text-sm font-normal">THB</span>
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/20">
                      <p className="text-xs opacity-80">ต้นทุนต่อชิ้น ({batchOutputPcs} ชิ้น)</p>
                      <p className="font-bold text-xl sm:text-2xl">
                        {costPerPiece.toFixed(2)} <span className="text-xs font-normal">THB</span>
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Selling Strategy Card */}
              <section className="bg-white rounded-2xl card-shadow border border-slate-200 p-5 space-y-5">
                <h3 className="font-bold text-base text-slate-800">กลยุทธ์การขาย</h3>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">ราคาขายที่แนะนำต่อชิ้น</label>
                  <div className="relative">
                    <input 
                      type="number"
                      step="0.5"
                      value={sellingPrice}
                      onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-bold text-xl text-slate-900 focus:ring-2 focus:ring-[#8d4b00] focus:outline-none"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-xs">THB</span>
                  </div>
                </div>

                {/* Progress Bar Visual */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500">ต้นทุน ({costPercent.toFixed(1)}%)</span>
                    <span className="text-[#006c49]">กำไร ({profitMarginPercent.toFixed(1)}%)</span>
                  </div>
                  <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex">
                    <div className="h-full bg-[#8d4b00] transition-all duration-300" style={{ width: `${Math.max(0, Math.min(100, costPercent))}%` }}></div>
                    <div className="h-full bg-[#00a572] transition-all duration-300" style={{ width: `${Math.max(0, Math.min(100, profitMarginPercent))}%` }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p className="text-[11px] text-slate-500 font-medium mb-0.5">กำไร/ชิ้น</p>
                    <p className={`font-bold text-base ${profitPerPiece >= 0 ? 'text-[#006c49]' : 'text-red-600'}`}>
                      {profitPerPiece >= 0 ? `+${profitPerPiece.toFixed(2)}` : profitPerPiece.toFixed(2)} THB
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p className="text-[11px] text-slate-500 font-medium mb-0.5">กำไรขั้นต้น (%)</p>
                    <p className={`font-bold text-base ${profitMarginPercent >= 0 ? 'text-[#006c49]' : 'text-red-600'}`}>
                      {profitMarginPercent.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <button 
                  onClick={handleSaveRecipeAnalysis}
                  className="w-full bg-[#D97706] hover:bg-[#8d4b00] text-white py-3.5 rounded-xl text-xs font-bold shadow-md active:scale-98 transition-all cursor-pointer"
                >
                  บันทึกการวิเคราะห์สูตร
                </button>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: PRODUCTION BATCH SUMMARY */}
      {subTab === 'summary' && (
        <div className="space-y-6">
          {/* Batch Header Info */}
          <section className="bg-white rounded-2xl p-5 card-shadow border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-100 text-[#006c49] font-bold text-xs rounded-bl-xl border-l border-b border-emerald-200">
              กำไร 42%
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 font-medium">Batch ID: #BK-20231024-01</span>
              <h2 className="text-2xl font-bold text-slate-900">คุกกี้เนยสด</h2>
              <div className="flex items-center gap-2 mt-1 text-xs text-slate-600">
                <span className="material-symbols-outlined text-base">inventory_2</span>
                <span className="font-semibold">จำนวนที่ผลิต: 100 ชิ้น</span>
              </div>
            </div>
          </section>

          {/* Profit Analysis Bento Grid */}
          <section className="grid grid-cols-2 gap-4">
            <div className="bg-[#8d4b00] text-white p-5 rounded-2xl card-shadow flex flex-col justify-between min-h-[120px]">
              <span className="text-xs opacity-80 font-medium">กำไรสุทธิ</span>
              <div className="font-bold text-2xl sm:text-3xl">฿1,450</div>
              <div className="text-[11px] opacity-90 flex items-center gap-1 font-semibold">
                <span className="material-symbols-outlined text-xs">trending_up</span>
                +12% จากรอบก่อน
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl card-shadow border border-slate-200 flex flex-col justify-between min-h-[120px]">
              <span className="text-xs text-slate-500 font-medium">จุดคุ้มทุน</span>
              <div className="flex flex-col">
                <span className="font-bold text-2xl sm:text-3xl text-[#8d4b00]">58</span>
                <span className="text-xs text-slate-500">ชิ้นที่ต้องขาย</span>
              </div>
            </div>
          </section>

          {/* Cost vs Revenue Section */}
          <section className="bg-white rounded-2xl p-5 card-shadow border border-slate-200 space-y-4">
            <h3 className="font-bold text-base text-slate-800">สัดส่วนต้นทุนต่อรายได้</h3>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <span className="text-slate-800">ต้นทุนรวม: ฿2,050</span>
                <span className="text-slate-500">58%</span>
              </div>
              <div className="w-full h-3.5 bg-amber-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#8d4b00] rounded-full transition-all duration-1000" style={{ width: '58%' }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#8d4b00]"></div>
                <span>ต้นทุนการผลิต</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-100"></div>
                <span>รายได้คาดการณ์</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs sm:text-sm">
              <span className="text-slate-600 font-medium">รายได้หากขายหมด (Total Revenue):</span>
              <span className="font-bold text-base text-[#006c49]">฿3,500</span>
            </div>
          </section>

          {/* Detailed Cost Breakdown */}
          <section className="bg-white rounded-2xl p-5 card-shadow border border-slate-200 space-y-3">
            <h3 className="font-bold text-base text-slate-800 mb-2">รายละเอียดต้นทุนรอบนี้</h3>
            
            <div className="divide-y divide-slate-100 text-xs sm:text-sm">
              <div className="flex justify-between items-center py-2.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-100/60 text-[#8d4b00]">
                    <span className="material-symbols-outlined text-lg">grocery</span>
                  </div>
                  <span className="font-semibold text-slate-800">วัตถุดิบ</span>
                </div>
                <span className="font-bold text-slate-800">฿1,200</span>
              </div>

              <div className="flex justify-between items-center py-2.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-100/60 text-[#8d4b00]">
                    <span className="material-symbols-outlined text-lg">package_2</span>
                  </div>
                  <span className="font-semibold text-slate-800">บรรจุภัณฑ์</span>
                </div>
                <span className="font-bold text-slate-800">฿350</span>
              </div>

              <div className="flex justify-between items-center py-2.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-100/60 text-[#8d4b00]">
                    <span className="material-symbols-outlined text-lg">mode_fan</span>
                  </div>
                  <span className="font-semibold text-slate-800">ค่าน้ำ/ไฟ/แก๊ส</span>
                </div>
                <span className="font-bold text-slate-800">฿200</span>
              </div>

              <div className="flex justify-between items-center py-2.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-100/60 text-[#8d4b00]">
                    <span className="material-symbols-outlined text-lg">group</span>
                  </div>
                  <span className="font-semibold text-slate-800">ค่าแรงผลิต</span>
                </div>
                <span className="font-bold text-slate-800">฿300</span>
              </div>
            </div>
          </section>

          {/* Efficiency Hero Image Card */}
          <section className="rounded-2xl h-44 relative overflow-hidden flex items-end p-5 card-shadow">
            <div className="absolute inset-0 z-0">
              <img 
                className="w-full h-full object-cover" 
                alt="Cookie Production" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZFK4jTO6_fA-_kadA7fv1FaW2hmAv1NbrKPDOWM36nuZHO5H3k-hQ-tppvlus46KEjayY0h3s5go2OWKDOU6OQcpwf5tkZJtLZE4rGjt8MgnzAvSV6xwux9kaVxj9NZjWEpuhBIfua23QiwaGF1x8BrcBe92ybVdQ7Z-t8E6MRJnFxBaph3DzJdtIOhXg7FxRzYZIaQbipqoSP-842VgXfy-na45nE59jz1_Itb7NAzNuC9z0mfJq" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            </div>
            <div className="relative z-10 text-white">
              <p className="text-xs font-medium text-amber-200">ประสิทธิภาพการผลิต</p>
              <h4 className="font-bold text-xl sm:text-2xl mt-0.5">ยอดเยี่ยม (High Efficiency)</h4>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 h-13 bg-[#8d4b00] hover:bg-amber-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md active:scale-98 transition-all cursor-pointer">
              <span className="material-symbols-outlined text-lg">save</span>
              บันทึกรอบการผลิต
            </button>
            <button className="flex-1 h-13 bg-white border border-slate-200 text-[#8d4b00] hover:bg-amber-50 rounded-xl text-xs font-bold flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer">
              <span className="material-symbols-outlined text-lg">share</span>
              แชร์รายงาน
            </button>
          </div>
        </div>
      )}

      {/* Add Recipe Ingredient Modal */}
      {showAddIngModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 card-shadow border border-slate-100 relative animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-[#8d4b00]">เพิ่มวัตถุดิบในสูตร</h3>
              <button 
                onClick={() => setShowAddIngModal(false)}
                className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleAddIngredientSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ชื่อวัตถุดิบ</label>
                <input 
                  type="text" 
                  required
                  placeholder="เช่น กลิ่นวานิลลา, ผงฟู" 
                  value={newIngName}
                  onChange={(e) => setNewIngName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ปริมาณที่ใช้</label>
                  <input 
                    type="text" 
                    required
                    value={newIngQty}
                    onChange={(e) => setNewIngQty(e.target.value)}
                    placeholder="เช่น 10ml, 1 ชช."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ต้นทุน/หน่วย (ข้อความ)</label>
                  <input 
                    type="text" 
                    value={newIngCostStr}
                    onChange={(e) => setNewIngCostStr(e.target.value)}
                    placeholder="เช่น 0.5/ml"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ราคารวม (บาท)</label>
                <input 
                  type="number" 
                  step="0.5"
                  required
                  value={newIngTotalCost}
                  onChange={(e) => setNewIngTotalCost(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddIngModal(false)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-[#8d4b00] text-white rounded-xl text-xs font-semibold hover:bg-amber-900"
                >
                  เพิ่มเข้าสูตร
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
