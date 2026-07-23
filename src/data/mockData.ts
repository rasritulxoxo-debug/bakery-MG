import { IngredientItem, RecentSale, RecipeIngredient, RecipeOverhead, CategoryReportItem, NotificationItem } from '../types';

export const INITIAL_INGREDIENTS: IngredientItem[] = [
  {
    id: 'ing-1',
    name: 'แป้งเค้ก',
    brandOrNote: 'พัดโบก',
    remainingAmount: 0.85,
    unit: 'kg',
    pricePerUnit: 35.00,
    subUnitLabel: '฿0.035 / g',
    status: 'low',
    icon: 'bakery_dining'
  },
  {
    id: 'ing-2',
    name: 'เนยจืด',
    brandOrNote: 'ตราเพรสซิเดนท์',
    remainingAmount: 4.20,
    unit: 'kg',
    pricePerUnit: 480.00,
    subUnitLabel: '฿0.48 / g',
    status: 'available',
    icon: 'opacity'
  },
  {
    id: 'ing-3',
    name: 'ไข่ไก่สด (เบอร์ 2)',
    brandOrNote: 'ฟาร์มท้องถิ่น',
    remainingAmount: 120,
    unit: 'pcs',
    pricePerUnit: 4.50,
    subUnitLabel: '฿4.50 / pc',
    status: 'available',
    icon: 'egg'
  },
  {
    id: 'ing-4',
    name: 'น้ำตาลทราย',
    brandOrNote: 'มิตรผล',
    remainingAmount: 25.0,
    unit: 'kg',
    pricePerUnit: 28.00,
    subUnitLabel: '฿0.028 / g',
    status: 'available',
    icon: 'ice_skating'
  },
  {
    id: 'ing-5',
    name: 'แป้งอเนกประสงค์',
    brandOrNote: 'ตราว่าว',
    remainingAmount: 1.10,
    unit: 'kg',
    pricePerUnit: 32.00,
    subUnitLabel: '฿0.032 / g',
    status: 'low',
    icon: 'grain'
  },
  {
    id: 'ing-6',
    name: 'ช็อกโกแลตชิพ',
    brandOrNote: 'ดาร์ก 60%',
    remainingAmount: 3.50,
    unit: 'kg',
    pricePerUnit: 240.00,
    subUnitLabel: '฿0.24 / g',
    status: 'available',
    icon: 'cookie'
  }
];

export const INITIAL_RECENT_SALES: RecentSale[] = [
  {
    id: 'sale-1',
    itemName: 'ครัวซองต์เนยสด',
    category: 'พาสทรี',
    time: '10:45 AM',
    quantityStr: '2 ชิ้น',
    amount: 170,
    profit: 45,
    icon: 'bakery_dining'
  },
  {
    id: 'sale-2',
    itemName: 'สตรอว์เบอร์รี่ชอร์ตเค้ก',
    category: 'เค้ก',
    time: '10:32 AM',
    quantityStr: '1 ชิ้น',
    amount: 125,
    profit: 32,
    icon: 'cake'
  },
  {
    id: 'sale-3',
    itemName: 'อเมริกาโน่เย็น',
    category: 'เครื่องดื่ม',
    time: '10:15 AM',
    quantityStr: '3 แก้ว',
    amount: 225,
    profit: 120,
    icon: 'coffee'
  },
  {
    id: 'sale-4',
    itemName: 'คุกกี้เนยสด',
    category: 'คุกกี้',
    time: '09:50 AM',
    quantityStr: '4 ชิ้น',
    amount: 60,
    profit: 34,
    icon: 'cookie'
  }
];

export const INITIAL_RECIPE_INGREDIENTS: RecipeIngredient[] = [
  {
    id: 'ring-1',
    name: 'แป้งอเนกประสงค์',
    quantity: '500g',
    costPerUnitStr: '0.04/g',
    totalCost: 20.00
  },
  {
    id: 'ring-2',
    name: 'เนยจืด',
    quantity: '200g',
    costPerUnitStr: '0.12/g',
    totalCost: 24.00
  },
  {
    id: 'ring-3',
    name: 'ช็อกโกแลตชิพ',
    quantity: '150g',
    costPerUnitStr: '0.08/g',
    totalCost: 12.00
  },
  {
    id: 'ring-4',
    name: 'น้ำตาลและไข่ไก่',
    quantity: 'อื่นๆ',
    costPerUnitStr: '-',
    totalCost: 4.00
  }
];

export const INITIAL_RECIPE_OVERHEADS: RecipeOverhead[] = [
  {
    id: 'oh-1',
    name: 'บรรจุภัณฑ์ (กล่อง/ถุง)',
    note: 'กล่องคราฟท์มาตรฐาน',
    cost: 2.50,
    icon: 'package_2'
  },
  {
    id: 'oh-2',
    name: 'ค่าน้ำ/ค่าไฟ',
    note: 'แก๊ส/ไฟฟ้า (10%)',
    cost: 6.00,
    icon: 'bolt'
  },
  {
    id: 'oh-3',
    name: 'ค่าแรง',
    note: 'เวลาเตรียมและอบ',
    cost: 5.00,
    icon: 'work'
  }
];

export const INITIAL_CATEGORY_REPORTS: CategoryReportItem[] = [
  {
    id: 'cat-1',
    categoryName: 'เค้กและเบเกอรี่',
    itemCount: 12,
    marginPercent: 48,
    totalSales: 42800,
    sharePercent: 34,
    icon: 'cake',
    products: [
      { name: 'สตรอว์เบอร์รี่ชอร์ตเค้ก', sales: 18500, unitsSold: 148 },
      { name: 'ช็อกโกแลตราวาเค้ก', sales: 14200, unitsSold: 118 },
      { name: 'ชีสเค้กหน้าไหม้', sales: 10100, unitsSold: 78 }
    ]
  },
  {
    id: 'cat-2',
    categoryName: 'ขนมปังอบสด',
    itemCount: 8,
    marginPercent: 32,
    totalSales: 31200,
    sharePercent: 25,
    icon: 'bakery_dining',
    products: [
      { name: 'ขนมปังโฮลวีท', sales: 12800, unitsSold: 160 },
      { name: 'ขนมปังเนยสด', sales: 10400, unitsSold: 208 },
      { name: 'ขนมปังกระเทียม', sales: 8000, unitsSold: 133 }
    ]
  },
  {
    id: 'cat-3',
    categoryName: 'คุกกี้และของแห้ง',
    itemCount: 15,
    marginPercent: 55,
    totalSales: 28500,
    sharePercent: 22,
    icon: 'cookie',
    products: [
      { name: 'คุกกี้เนยสด', sales: 13500, unitsSold: 900 },
      { name: 'คุกกี้อัลมอนด์', sales: 9200, unitsSold: 460 },
      { name: 'บราวนี่อบกรอบ', sales: 5800, unitsSold: 230 }
    ]
  },
  {
    id: 'cat-4',
    categoryName: 'พาสทรี',
    itemCount: 6,
    marginPercent: 42,
    totalSales: 12200,
    sharePercent: 12,
    icon: 'flatware',
    products: [
      { name: 'ครัวซองต์เนยสด', sales: 8500, unitsSold: 100 },
      { name: 'พายสับปะรด', sales: 3700, unitsSold: 74 }
    ]
  },
  {
    id: 'cat-5',
    categoryName: 'เครื่องดื่ม',
    itemCount: 10,
    marginPercent: 62,
    totalSales: 9800,
    sharePercent: 7,
    icon: 'coffee',
    products: [
      { name: 'อเมริกาโน่เย็น', sales: 5400, unitsSold: 72 },
      { name: 'ชาไทยเย็น', sales: 4400, unitsSold: 88 }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'วัตถุดิบใกล้หมดเตือน!',
    message: 'เนยจืด และ แป้งอเนกประสงค์ เหลือต่ำกว่า 15% ของสต็อก',
    time: '5 นาทีที่แล้ว',
    read: false,
    type: 'alert'
  },
  {
    id: 'notif-2',
    title: 'ยอดขายทะลุเป้าหมาย',
    message: 'กำไรขั้นต้นประจำวันเพิ่มขึ้น +12.5% สูงกว่าเป้าหมายที่ตั้งไว้',
    time: '1 ชั่วโมงที่แล้ว',
    read: false,
    type: 'success'
  },
  {
    id: 'notif-3',
    title: 'บันทึกสูตรอาหารแล้ว',
    message: 'อัปเดตการวิเคราะห์ต้นทุน คุกกี้เนยสด เรียบร้อย',
    time: '3 ชั่วโมงที่แล้ว',
    read: true,
    type: 'info'
  }
];
