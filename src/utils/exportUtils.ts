import * as XLSX from 'xlsx';
import { IngredientItem, RecentSale, RecipeIngredient, CategoryReportItem } from '../types';

export function exportToExcel(
  sales: RecentSale[],
  ingredients: IngredientItem[],
  recipes: RecipeIngredient[],
  categories: CategoryReportItem[]
) {
  const wb = XLSX.utils.book_new();

  // 1. Sales Sheet
  const salesData = sales.map((s, idx) => ({
    'ลำดับ': idx + 1,
    'รายการสินค้า': s.itemName,
    'หมวดหมู่': s.category,
    'เวลา': s.time,
    'จำนวน': s.quantityStr,
    'ยอดขาย (บาท)': s.amount,
    'กำไร (บาท)': s.profit,
  }));
  const wsSales = XLSX.utils.json_to_sheet(salesData);
  XLSX.utils.book_append_sheet(wb, wsSales, 'ยอดขายล่าสุด');

  // 2. Inventory Sheet
  const inventoryData = ingredients.map((i, idx) => ({
    'ลำดับ': idx + 1,
    'ชื่อวัตถุดิบ': i.name,
    'ยี่ห้อ/หมายเหตุ': i.brandOrNote || '-',
    'คงเหลือ': i.remainingAmount,
    'หน่วย': i.unit,
    'ราคาต่อหน่วย (บาท)': i.pricePerUnit,
    'หน่วยย่อย': i.subUnitLabel,
    'สถานะ': i.status === 'available' ? 'มีสินค้า' : i.status === 'low' ? 'ใกล้หมด' : 'หมดสต็อก',
  }));
  const wsInventory = XLSX.utils.json_to_sheet(inventoryData);
  XLSX.utils.book_append_sheet(wb, wsInventory, 'คลังวัตถุดิบ');

  // 3. Recipe Ingredients Sheet
  const recipeData = recipes.map((r, idx) => ({
    'ลำดับ': idx + 1,
    'วัตถุดิบ': r.name,
    'ปริมาณที่ใช้': r.quantity,
    'ต้นทุน/หน่วย': r.costPerUnitStr,
    'ราคารวม (บาท)': r.totalCost,
  }));
  const wsRecipes = XLSX.utils.json_to_sheet(recipeData);
  XLSX.utils.book_append_sheet(wb, wsRecipes, 'ต้นทุนสูตรอาหาร');

  // 4. Category Summary Sheet
  const categoryData = categories.map((c, idx) => ({
    'ลำดับ': idx + 1,
    'หมวดหมู่': c.categoryName,
    'จำนวนรายการ': c.itemCount,
    'อัตรากำไรขั้นต้น (%)': c.marginPercent,
    'ยอดขายรวม (บาท)': c.totalSales,
    'สัดส่วนยอดขาย (%)': c.sharePercent,
  }));
  const wsCategory = XLSX.utils.json_to_sheet(categoryData);
  XLSX.utils.book_append_sheet(wb, wsCategory, 'รายงานตามหมวดหมู่');

  const todayStr = new Date().toISOString().split('T')[0];
  XLSX.writeFile(wb, `Bakery_Report_${todayStr}.xlsx`);
}

export function exportToPDFPrint(
  sales: RecentSale[],
  ingredients: IngredientItem[],
  totalSales: number,
  totalProfit: number
) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('กรุณะอนุญาตให้เปิด Pop-up เพื่อพิมพ์รายงาน PDF');
    return;
  }

  const today = new Date().toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const salesRows = sales
    .map(
      (s, i) => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${i + 1}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${s.itemName}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${s.category}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${s.time}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${s.quantityStr}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: #8d4b00;">฿${s.amount.toLocaleString()}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: #006c49;">฿${s.profit.toLocaleString()}</td>
    </tr>
  `
    )
    .join('');

  const ingredientRows = ingredients
    .map(
      (ing, i) => `
    <tr>
      <td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${ing.name}</td>
      <td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; text-align: right;">${ing.remainingAmount} ${ing.unit}</td>
      <td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; text-align: right;">฿${ing.pricePerUnit.toFixed(2)}</td>
      <td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">
        <span style="color: ${ing.status === 'low' ? '#dc2626' : '#059669'}; font-weight: bold;">
          ${ing.status === 'low' ? 'ใกล้หมด' : 'ปกติ'}
        </span>
      </td>
    </tr>
  `
    )
    .join('');

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="th">
    <head>
      <meta charset="UTF-8">
      <title>รายงานระบบจัดการร้านเบเกอรี่ (Bakery Manager)</title>
      <style>
        body { font-family: 'Sarabun', 'Noto Sans Thai', sans-serif; color: #0d1c2e; padding: 24px; }
        h1 { color: #8d4b00; margin-bottom: 4px; font-size: 24px; }
        .meta { color: #64748b; font-size: 12px; margin-bottom: 20px; }
        .summary-box { display: flex; gap: 16px; margin-bottom: 24px; }
        .card { flex: 1; background: #fffbeb; border: 1px solid #fde68a; padding: 12px; rounded: 8px; border-radius: 8px; }
        .card-title { font-size: 11px; color: #78350f; font-weight: bold; }
        .card-val { font-size: 20px; font-weight: bold; color: #8d4b00; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 12px; }
        th { background: #f8fafc; border-bottom: 2px solid #cbd5e1; padding: 8px; text-align: left; }
        .footer { text-align: center; font-size: 11px; color: #94a3b8; margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 12px; }
      </style>
    </head>
    <body>
      <h1>🧁 รายงานสรุประบบ Bakery Manager</h1>
      <div class="meta">วันที่พิมพ์รายงาน: ${today} • ออกโดยระบบ Bakery Manager</div>

      <div class="summary-box">
        <div class="card">
          <div class="card-title">ยอดขายรวม</div>
          <div class="card-val">฿${totalSales.toLocaleString()}</div>
        </div>
        <div class="card" style="background: #ecfdf5; border-color: #a7f3d0;">
          <div class="card-title" style="color: #065f46;">กำไรสุทธิรวม</div>
          <div class="card-val" style="color: #006c49;">฿${totalProfit.toLocaleString()}</div>
        </div>
      </div>

      <h2 style="font-size: 16px; color: #1e293b; margin-bottom: 8px;">🧾 รายการขายล่าสุด</h2>
      <table>
        <thead>
          <tr>
            <th style="text-align: center;">#</th>
            <th>รายการ</th>
            <th>หมวดหมู่</th>
            <th style="text-align: center;">เวลา</th>
            <th style="text-align: center;">จำนวน</th>
            <th style="text-align: right;">ยอดขาย</th>
            <th style="text-align: right;">กำไร</th>
          </tr>
        </thead>
        <tbody>
          ${salesRows}
        </tbody>
      </table>

      <h2 style="font-size: 16px; color: #1e293b; margin-bottom: 8px;">📦 คลังวัตถุดิบล่าสุด</h2>
      <table>
        <thead>
          <tr>
            <th>วัตถุดิบ</th>
            <th style="text-align: right;">คงเหลือ</th>
            <th style="text-align: right;">ราคา/หน่วย</th>
            <th style="text-align: center;">สถานะ</th>
          </tr>
        </thead>
        <tbody>
          ${ingredientRows}
        </tbody>
      </table>

      <div class="footer">
        ระบบจัดการร้านเบเกอรี่ (Bakery Manager Pro) • เอกสารออกอัตโนมัติ
      </div>

      <script>
        window.onload = function() {
          window.print();
        }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
