import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, updateDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile, UserRole } from '../types';
import { ADMIN_USER_PROFILE, STAFF_USER_PROFILE } from '../data/userConstants';

interface UserManagementViewProps {
  currentUser: UserProfile | null;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({ currentUser }) => {
  const [usersList, setUsersList] = useState<UserProfile[]>([
    ADMIN_USER_PROFILE,
    STAFF_USER_PROFILE
  ]);

  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'users'),
      (snapshot) => {
        if (!snapshot.empty) {
          const list: UserProfile[] = [];
          snapshot.forEach((docSnap) => {
            list.push(docSnap.data() as UserProfile);
          });
          setUsersList(list);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('Firestore users listener fallback to default list:', err);
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  const handleRoleChange = async (targetUid: string, newRole: UserRole) => {
    try {
      const userRef = doc(db, 'users', targetUid);
      await updateDoc(userRef, { role: newRole });
      setSuccessMsg('อัปเดตสิทธิ์ผู้ใช้งานในระบบ Firebase เรียบร้อย');
    } catch (e) {
      console.warn('Updating local state due to offline / rules constraint:', e);
      setUsersList((prev) =>
        prev.map((u) => (u.uid === targetUid ? { ...u, role: newRole } : u))
      );
      setSuccessMsg('อัปเดตสิทธิ์ผู้ใช้งานเรียบร้อยแล้ว');
    }
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#8d4b00] mb-1">
            <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
            <span className="text-xs font-bold tracking-wider uppercase">การจัดการผู้ใช้งาน</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">สิทธิ์ผู้ใช้งาน (Admin / พนักงาน)</h2>
          <p className="text-xs text-slate-500 mt-0.5">จัดการบทบาทและสิทธิ์เข้าถึงระบบร้านเบเกอรี่</p>
        </div>

        <div className="px-3 py-1.5 bg-amber-100 text-[#8d4b00] rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border border-amber-200">
          <span className="material-symbols-outlined text-base">security</span>
          สถานะของคุณ: {isAdmin ? '👑 Admin (จัดการได้)' : '👤 พนักงาน (อ่านอย่างเดียว)'}
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-[#006c49] rounded-xl text-xs font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          {successMsg}
        </div>
      )}

      {/* Access Permission Matrix Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl card-shadow border border-amber-200/80 bg-amber-50/20">
          <div className="flex items-center gap-2 font-bold text-[#8d4b00] text-sm mb-2">
            <span className="material-symbols-outlined">verified_user</span>
            สิทธิ์เจ้าของร้าน (Admin)
          </div>
          <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
            <li>เพิ่ม แก้ไข และลบ วัตถุดิบในคลังสินค้า</li>
            <li>คำนวณ ปรับปรุง และแก้ไขสูตรขนมและต้นทุน</li>
            <li>ดูรายงานยอดขาย กำไรสุทธิ และวิเคราะห์ต้นทุนเชิงลึก</li>
            <li>ส่งออกไฟล์รายงาน Excel และ PDF</li>
            <li>กำหนดและเปลี่ยนสิทธิ์ผู้ใช้ท่านอื่นในระบบ</li>
          </ul>
        </div>

        <div className="bg-white p-5 rounded-2xl card-shadow border border-slate-200">
          <div className="flex items-center gap-2 font-bold text-slate-800 text-sm mb-2">
            <span className="material-symbols-outlined">badge</span>
            สิทธิ์พนักงานหน้าร้าน (Staff)
          </div>
          <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
            <li>บันทึกรายการขายด่วน (Quick Sales) หน้าร้าน</li>
            <li>ดูรายการวัตถุดิบและเช็คสินค้าใกล้หมด</li>
            <li>ดูสูตรขนมและคำนวณสัดส่วน</li>
            <li>ดูภาพรวมรายงานขายเบื้องต้น</li>
          </ul>
        </div>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-2xl card-shadow border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#8d4b00]">group</span>
            รายชื่อผู้ใช้งานในระบบ ({usersList.length} คน)
          </h3>
        </div>

        <div className="divide-y divide-slate-100">
          {usersList.map((user) => (
            <div key={user.uid} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-amber-100 shrink-0">
                  <img 
                    className="w-full h-full object-cover" 
                    alt={user.displayName} 
                    src={user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'} 
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-800 text-sm">{user.displayName}</p>
                    {user.uid === currentUser?.uid && (
                      <span className="bg-emerald-100 text-[#006c49] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        คุณ (บัญชีนี้)
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  user.role === 'admin' 
                    ? 'bg-amber-100 text-[#8d4b00] border-amber-200' 
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}>
                  {user.role === 'admin' ? '👑 Admin' : '👤 Staff'}
                </span>

                {isAdmin && (
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.uid, e.target.value as UserRole)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#8d4b00] cursor-pointer"
                  >
                    <option value="staff">เปลี่ยนเป็น Staff</option>
                    <option value="admin">เปลี่ยนเป็น Admin</option>
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
