import React, { useState } from 'react';
import { IngredientItem } from '../types';

interface InventoryViewProps {
  ingredients: IngredientItem[];
  onAddIngredient: (item: Omit<IngredientItem, 'id'>) => void;
  onUpdateIngredient: (item: IngredientItem) => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({
  ingredients,
  onAddIngredient,
  onUpdateIngredient,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<IngredientItem | null>(null);

  // Form states for adding/editing
  const [name, setName] = useState('');
  const [brandOrNote, setBrandOrNote] = useState('');
  const [remainingAmount, setRemainingAmount] = useState('1.0');
  const [unit, setUnit] = useState('kg');
  const [pricePerUnit, setPricePerUnit] = useState('35.00');
  const [status, setStatus] = useState<'available' | 'low' | 'out_of_stock'>('available');

  const filteredIngredients = ingredients.filter(ing => 
    ing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (ing.brandOrNote && ing.brandOrNote.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const lowStockCount = ingredients.filter(i => i.status === 'low' || i.status === 'out_of_stock').length;
  const totalValue = ingredients.reduce((acc, curr) => acc + (curr.remainingAmount * curr.pricePerUnit), 12450);

  const handleOpenAdd = () => {
    setName('');
    setBrandOrNote('');
    setRemainingAmount('1.0');
    setUnit('kg');
    setPricePerUnit('35.00');
    setStatus('available');
    setShowAddModal(true);
  };

  const handleOpenEdit = (item: IngredientItem) => {
    setEditingItem(item);
    setName(item.name);
    setBrandOrNote(item.brandOrNote || '');
    setRemainingAmount(item.remainingAmount.toString());
    setUnit(item.unit);
    setPricePerUnit(item.pricePerUnit.toString());
    setStatus(item.status);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const price = parseFloat(pricePerUnit) || 0;
    const qty = parseFloat(remainingAmount) || 0;
    const subUnitVal = unit === 'kg' ? (price / 1000).toFixed(3) : price.toFixed(2);
    const subUnitLabel = unit === 'kg' ? `฿${subUnitVal} / g` : `฿${subUnitVal} / pc`;

    onAddIngredient({
      name: name.trim(),
      brandOrNote: brandOrNote.trim() || undefined,
      remainingAmount: qty,
      unit,
      pricePerUnit: price,
      subUnitLabel,
      status,
      icon: 'bakery_dining',
    });

    setShowAddModal(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !name.trim()) return;

    const price = parseFloat(pricePerUnit) || 0;
    const qty = parseFloat(remainingAmount) || 0;
    const subUnitVal = unit === 'kg' ? (price / 1000).toFixed(3) : price.toFixed(2);
    const subUnitLabel = unit === 'kg' ? `฿${subUnitVal} / g` : `฿${subUnitVal} / pc`;

    onUpdateIngredient({
      ...editingItem,
      name: name.trim(),
      brandOrNote: brandOrNote.trim() || undefined,
      remainingAmount: qty,
      unit,
      pricePerUnit: price,
      subUnitLabel,
      status,
    });

    setEditingItem(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Title & Search Section */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">คลังวัตถุดิบ</h2>
            <p className="text-xs text-slate-500 mt-0.5">การจัดการคลังสินค้าและราคาต้นทุน</p>
          </div>
          <button 
            onClick={handleOpenAdd}
            className="bg-[#8d4b00] hover:bg-amber-900 text-white h-12 px-6 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            เพิ่มวัตถุดิบ
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ค้นหาวัตถุดิบ (เช่น แป้ง, เนย...)"
            className="w-full h-13 pl-12 pr-4 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#8d4b00] focus:border-[#8d4b00] transition-all outline-none card-shadow"
          />
        </div>
      </div>

      {/* Inventory Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl card-shadow border border-slate-100">
          <p className="text-xs text-slate-500 font-medium mb-1">รายการทั้งหมด</p>
          <p className="font-bold text-2xl text-[#8d4b00]">{ingredients.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl card-shadow border border-slate-100">
          <p className="text-xs text-slate-500 font-medium mb-1">สินค้าใกล้หมด</p>
          <p className="font-bold text-2xl text-red-600">{lowStockCount}</p>
        </div>
        <div className="bg-white p-4 rounded-xl card-shadow border border-slate-100">
          <p className="text-xs text-slate-500 font-medium mb-1">มูลค่าคลังสินค้า</p>
          <p className="font-bold text-2xl text-slate-800">฿{Math.round(totalValue).toLocaleString()}</p>
        </div>
        <div className="bg-white p-4 rounded-xl card-shadow border border-slate-100">
          <p className="text-xs text-slate-500 font-medium mb-1">การแจ้งเตือนราคา</p>
          <p className="font-bold text-2xl text-[#006c49]">2</p>
        </div>
      </div>

      {/* Ingredients List */}
      <div className="bg-white rounded-2xl card-shadow overflow-hidden border border-slate-100">
        {/* Table Header for Desktop */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500">
          <div className="col-span-5">ชื่อวัตถุดิบ</div>
          <div className="col-span-2 text-right">คงเหลือ</div>
          <div className="col-span-2 text-right">ราคาต่อหน่วย</div>
          <div className="col-span-2 text-right">หน่วยย่อย</div>
          <div className="col-span-1 text-center">จัดการ</div>
        </div>

        {/* List Content */}
        <div className="divide-y divide-slate-100">
          {filteredIngredients.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">ไม่พบวัตถุดิบที่ค้นหา</div>
          ) : (
            filteredIngredients.map((item) => (
              <div 
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 px-5 py-4 hover:bg-amber-50/30 transition-colors items-center"
              >
                <div className="col-span-5 flex items-center gap-3.5">
                  <div className="w-11 h-11 bg-amber-100/60 rounded-xl flex items-center justify-center text-[#8d4b00] shrink-0">
                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-800 text-sm md:text-base">{item.name}</p>
                      {item.status === 'low' && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 uppercase">
                          สินค้าใกล้หมด
                        </span>
                      )}
                      {item.status === 'available' && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                          มีสินค้า
                        </span>
                      )}
                    </div>
                    {item.brandOrNote && (
                      <p className="text-xs text-slate-500">{item.brandOrNote}</p>
                    )}
                  </div>
                </div>

                <div className="col-span-2 flex justify-between md:block md:text-right">
                  <span className="md:hidden text-xs text-slate-400 font-medium">คงเหลือ:</span>
                  <span className={`font-bold text-sm ${item.status === 'low' ? 'text-red-600' : 'text-slate-800'}`}>
                    {item.remainingAmount} {item.unit}
                  </span>
                </div>

                <div className="col-span-2 flex justify-between md:block md:text-right">
                  <span className="md:hidden text-xs text-slate-400 font-medium">ราคาต่อหน่วย:</span>
                  <span className="font-semibold text-slate-700 text-sm">฿{item.pricePerUnit.toFixed(2)}</span>
                </div>

                <div className="col-span-2 flex justify-between md:block md:text-right">
                  <span className="md:hidden text-xs text-slate-400 font-medium">หน่วยย่อย:</span>
                  <span className="text-xs text-slate-500">{item.subUnitLabel}</span>
                </div>

                <div className="col-span-1 text-right md:text-center mt-2 md:mt-0">
                  <button 
                    onClick={() => handleOpenEdit(item)}
                    className="p-2 hover:bg-amber-100/60 rounded-full text-[#8d4b00] transition-colors cursor-pointer"
                    title="แก้ไข"
                  >
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Ingredient Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 card-shadow border border-slate-100 relative animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-[#8d4b00]">เพิ่มวัตถุดิบใหม่</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveAdd} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ชื่อวัตถุดิบ</label>
                <input 
                  type="text" 
                  required
                  placeholder="เช่น ผงโกโก้ 100%" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ยี่ห้อ / รายละเอียด</label>
                <input 
                  type="text" 
                  placeholder="เช่น ตราแวนฮูเต็น" 
                  value={brandOrNote}
                  onChange={(e) => setBrandOrNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ปริมาณคงเหลือ</label>
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={remainingAmount}
                    onChange={(e) => setRemainingAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">หน่วยนับ</label>
                  <select 
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  >
                    <option value="kg">kg (กิโลกรัม)</option>
                    <option value="pcs">pcs (ชิ้น/กล่อง)</option>
                    <option value="g">g (กรัม)</option>
                    <option value="ลิตร">ลิตร</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ราคาต่อหน่วย (บาท)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    required
                    value={pricePerUnit}
                    onChange={(e) => setPricePerUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">สถานะ</label>
                  <select 
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  >
                    <option value="available">มีสินค้า</option>
                    <option value="low">สินค้าใกล้หมด</option>
                    <option value="out_of_stock">หมดสต็อก</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-[#8d4b00] text-white rounded-xl text-xs font-semibold hover:bg-amber-900"
                >
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Ingredient Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 card-shadow border border-slate-100 relative animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-[#8d4b00]">แก้ไขวัตถุดิบ: {editingItem.name}</h3>
              <button 
                onClick={() => setEditingItem(null)}
                className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ชื่อวัตถุดิบ</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ยี่ห้อ / รายละเอียด</label>
                <input 
                  type="text" 
                  value={brandOrNote}
                  onChange={(e) => setBrandOrNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ปริมาณคงเหลือ</label>
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={remainingAmount}
                    onChange={(e) => setRemainingAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ราคาต่อหน่วย (บาท)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    required
                    value={pricePerUnit}
                    onChange={(e) => setPricePerUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">สถานะ</label>
                <select 
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                >
                  <option value="available">มีสินค้า</option>
                  <option value="low">สินค้าใกล้หมด</option>
                  <option value="out_of_stock">หมดสต็อก</option>
                </select>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="w-1/2 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-[#8d4b00] text-white rounded-xl text-xs font-semibold hover:bg-amber-900"
                >
                  อัปเดตข้อมูล
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
