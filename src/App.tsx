import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DashboardView } from './components/DashboardView';
import { InventoryView } from './components/InventoryView';
import { RecipesView } from './components/RecipesView';
import { SalesView } from './components/SalesView';
import { UserManagementView } from './components/UserManagementView';
import { LoginModal } from './components/LoginModal';

import { exportToExcel, exportToPDFPrint } from './utils/exportUtils';

import {
  TabType,
  IngredientItem,
  RecentSale,
  RecipeIngredient,
  RecipeOverhead,
  CategoryReportItem,
  NotificationItem,
  UserProfile,
} from './types';

import {
  INITIAL_INGREDIENTS,
  INITIAL_RECENT_SALES,
  INITIAL_RECIPE_INGREDIENTS,
  INITIAL_RECIPE_OVERHEADS,
  INITIAL_CATEGORY_REPORTS,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import { ADMIN_USER_PROFILE } from './data/userConstants';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('bm_current_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return ADMIN_USER_PROFILE;
  });

  const [showLoginModal, setShowLoginModal] = useState(false);

  // Load persistent state from localStorage or initial mock data
  const [ingredients, setIngredients] = useState<IngredientItem[]>(() => {
    const saved = localStorage.getItem('bm_ingredients');
    return saved ? JSON.parse(saved) : INITIAL_INGREDIENTS;
  });

  const [recentSales, setRecentSales] = useState<RecentSale[]>(() => {
    const saved = localStorage.getItem('bm_recent_sales');
    return saved ? JSON.parse(saved) : INITIAL_RECENT_SALES;
  });

  const [recipeIngredients, setRecipeIngredients] = useState<RecipeIngredient[]>(() => {
    const saved = localStorage.getItem('bm_recipe_ingredients');
    return saved ? JSON.parse(saved) : INITIAL_RECIPE_INGREDIENTS;
  });

  const [recipeOverheads] = useState<RecipeOverhead[]>(INITIAL_RECIPE_OVERHEADS);
  const [categoryReports] = useState<CategoryReportItem[]>(INITIAL_CATEGORY_REPORTS);

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('bm_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const profile = userDoc.data() as UserProfile;
            setCurrentUser(profile);
            localStorage.setItem('bm_current_user', JSON.stringify(profile));
          } else {
            const profile: UserProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email || '',
              displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'ผู้ใช้งาน',
              role: 'admin',
              photoURL: firebaseUser.photoURL || '',
            };
            setCurrentUser(profile);
            localStorage.setItem('bm_current_user', JSON.stringify(profile));
          }
        } catch (e) {
          console.warn('Auth state doc fetch:', e);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Save to localStorage on state changes
  useEffect(() => {
    localStorage.setItem('bm_ingredients', JSON.stringify(ingredients));
  }, [ingredients]);

  useEffect(() => {
    localStorage.setItem('bm_recent_sales', JSON.stringify(recentSales));
  }, [recentSales]);

  useEffect(() => {
    localStorage.setItem('bm_recipe_ingredients', JSON.stringify(recipeIngredients));
  }, [recipeIngredients]);

  useEffect(() => {
    localStorage.setItem('bm_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bm_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('bm_current_user');
    }
  }, [currentUser]);

  // Firestore Sync Listeners
  useEffect(() => {
    const unsubIngredients = onSnapshot(collection(db, 'ingredients'), (snap) => {
      if (!snap.empty) {
        const list: IngredientItem[] = [];
        snap.forEach((docSnap) => list.push({ id: docSnap.id, ...docSnap.data() } as IngredientItem));
        setIngredients(list);
      }
    }, (err) => console.warn('Firestore ingredients listener fallback:', err));

    const unsubSales = onSnapshot(collection(db, 'recentSales'), (snap) => {
      if (!snap.empty) {
        const list: RecentSale[] = [];
        snap.forEach((docSnap) => list.push({ id: docSnap.id, ...docSnap.data() } as RecentSale));
        setRecentSales(list);
      }
    }, (err) => console.warn('Firestore sales listener fallback:', err));

    const unsubRecipes = onSnapshot(collection(db, 'recipes'), (snap) => {
      if (!snap.empty) {
        const list: RecipeIngredient[] = [];
        snap.forEach((docSnap) => list.push({ id: docSnap.id, ...docSnap.data() } as RecipeIngredient));
        setRecipeIngredients(list);
      }
    }, (err) => console.warn('Firestore recipes listener fallback:', err));

    return () => {
      unsubIngredients();
      unsubSales();
      unsubRecipes();
    };
  }, []);

  // Handlers
  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleAddIngredient = async (newIng: Omit<IngredientItem, 'id'>) => {
    const id = `ing-${Date.now()}`;
    const item: IngredientItem = { ...newIng, id };
    
    setIngredients((prev) => [item, ...prev]);

    try {
      await setDoc(doc(db, 'ingredients', id), item);
    } catch (e) {
      console.warn('Saved ingredient locally:', e);
    }
  };

  const handleUpdateIngredient = async (updated: IngredientItem) => {
    setIngredients((prev) =>
      prev.map((ing) => (ing.id === updated.id ? updated : ing))
    );

    try {
      await setDoc(doc(db, 'ingredients', updated.id), updated);
    } catch (e) {
      console.warn('Updated ingredient locally:', e);
    }
  };

  const handleAddQuickSale = async (newSale: Omit<RecentSale, 'id' | 'time'>) => {
    const timeNow = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const id = `sale-${Date.now()}`;
    const saleItem: RecentSale = {
      ...newSale,
      id,
      time: timeNow,
    };

    setRecentSales((prev) => [saleItem, ...prev]);

    try {
      await setDoc(doc(db, 'recentSales', id), {
        ...saleItem,
        createdAt: new Date().toISOString(),
        createdBy: currentUser?.displayName || 'พนักงาน',
      });
    } catch (e) {
      console.warn('Saved sale locally:', e);
    }

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'บันทึกการขายสำเร็จ',
      message: `ขาย ${saleItem.itemName} จำนวน ${saleItem.quantityStr} ยอด ${saleItem.amount} บาท`,
      time: 'เมื่อครู่นี้',
      read: false,
      type: 'success',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleAddRecipeIngredient = async (newRing: Omit<RecipeIngredient, 'id'>) => {
    const id = `ring-${Date.now()}`;
    const item: RecipeIngredient = {
      ...newRing,
      id,
    };
    setRecipeIngredients((prev) => [...prev, item]);

    try {
      await setDoc(doc(db, 'recipes', id), item);
    } catch (e) {
      console.warn('Saved recipe ingredient locally:', e);
    }
  };

  const handleRemoveRecipeIngredient = (id: string) => {
    setRecipeIngredients((prev) => prev.filter((item) => item.id !== id));
  };

  // Export handlers
  const handleExportExcel = () => {
    exportToExcel(recentSales, ingredients, recipeIngredients, categoryReports);
  };

  const handleExportPDF = () => {
    const totalSalesVal = recentSales.reduce((acc, curr) => acc + curr.amount, 0);
    const totalProfitVal = recentSales.reduce((acc, curr) => acc + curr.profit, 0);
    exportToPDFPrint(recentSales, ingredients, totalSalesVal, totalProfitVal);
  };

  // Determine current top header title
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'ภาพรวมระบบ';
      case 'inventory':
        return 'จัดการคลังวัตถุดิบ';
      case 'recipes':
        return 'คำนวณสูตรและต้นทุน';
      case 'sales':
        return 'รายงานตามหมวดหมู่';
      case 'users':
        return 'การจัดการผู้ใช้งาน';
      default:
        return 'Bakery Manager';
    }
  };

  const lowStockItems = ingredients.filter((i) => i.status === 'low');

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#0d1c2e] font-sans pb-28">
      {/* Top Header */}
      <Header
        title={getHeaderTitle()}
        notifications={notifications}
        currentUser={currentUser}
        onOpenLoginModal={() => setShowLoginModal(true)}
        onMarkNotificationRead={handleMarkNotificationRead}
        onExportExcel={handleExportExcel}
        onExportPDF={handleExportPDF}
      />

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 pt-5 pb-8">
        {activeTab === 'dashboard' && (
          <DashboardView
            recentSales={recentSales}
            onAddQuickSale={handleAddQuickSale}
            onNavigateToInventory={() => setActiveTab('inventory')}
            lowStockItems={lowStockItems}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryView
            ingredients={ingredients}
            onAddIngredient={handleAddIngredient}
            onUpdateIngredient={handleUpdateIngredient}
          />
        )}

        {activeTab === 'recipes' && (
          <RecipesView
            recipeIngredients={recipeIngredients}
            recipeOverheads={recipeOverheads}
            onAddRecipeIngredient={handleAddRecipeIngredient}
            onRemoveRecipeIngredient={handleRemoveRecipeIngredient}
          />
        )}

        {activeTab === 'sales' && (
          <SalesView categories={categoryReports} />
        )}

        {activeTab === 'users' && (
          <UserManagementView currentUser={currentUser} />
        )}
      </main>

      {/* Login & Authentication Modal */}
      {showLoginModal && (
        <LoginModal
          currentUser={currentUser}
          onClose={() => setShowLoginModal(false)}
          onUserChanged={(u) => setCurrentUser(u)}
        />
      )}

      {/* Fixed Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
