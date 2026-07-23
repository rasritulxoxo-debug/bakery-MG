import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signOut 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../firebase';
import { UserProfile, UserRole } from '../types';
import { ADMIN_USER_PROFILE, STAFF_USER_PROFILE } from '../data/userConstants';

interface LoginModalProps {
  currentUser: UserProfile | null;
  onClose: () => void;
  onUserChanged: (user: UserProfile | null) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  currentUser,
  onClose,
  onUserChanged,
}) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('staff');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchOrCreateUserProfile = async (
    uid: string,
    emailStr: string,
    nameStr: string,
    defaultRole: UserRole = 'staff',
    photoURL?: string
  ): Promise<UserProfile> => {
    try {
      const userDocRef = doc(db, 'users', uid);
      const userSnap = await getDoc(userDocRef);

      if (userSnap.exists()) {
        const data = userSnap.data();
        return {
          uid,
          email: data.email || emailStr,
          displayName: data.displayName || nameStr,
          role: (data.role as UserRole) || defaultRole,
          photoURL: data.photoURL || photoURL,
          createdAt: data.createdAt,
        };
      } else {
        const profile: UserProfile = {
          uid,
          email: emailStr,
          displayName: nameStr || emailStr.split('@')[0],
          role: defaultRole,
          photoURL: photoURL || '',
          createdAt: new Date().toISOString(),
        };
        await setDoc(userDocRef, profile);
        return profile;
      }
    } catch (e) {
      console.warn('Firestore user fetch fallback:', e);
      return {
        uid,
        email: emailStr,
        displayName: nameStr || emailStr.split('@')[0],
        role: defaultRole,
        photoURL: photoURL || '',
      };
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const cleanInputUser = email.trim().toLowerCase();
    
    // Check custom credentials for Admin ราศรีตุลย์ (user: rasrixoxo, pass: rasri121142x)
    if (
      (cleanInputUser === 'rasrixoxo' || cleanInputUser === 'rasrixoxo@bakerymanager.com' || cleanInputUser === 'admin') &&
      password === 'rasri121142x'
    ) {
      onUserChanged(ADMIN_USER_PROFILE);
      setLoading(false);
      onClose();
      return;
    }

    try {
      if (isRegister) {
        const userCred = await createUserWithEmailAndPassword(auth, email.includes('@') ? email : `${email}@bakerymanager.com`, password);
        const profile = await fetchOrCreateUserProfile(
          userCred.user.uid,
          userCred.user.email || email,
          displayName || email.split('@')[0],
          selectedRole
        );
        onUserChanged(profile);
      } else {
        const emailToUse = email.includes('@') ? email : `${email}@bakerymanager.com`;
        const userCred = await signInWithEmailAndPassword(auth, emailToUse, password);
        const profile = await fetchOrCreateUserProfile(
          userCred.user.uid,
          userCred.user.email || emailToUse,
          userCred.user.displayName || email.split('@')[0],
          'admin'
        );
        onUserChanged(profile);
      }
      onClose();
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setErrorMsg('ผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง (ลองใช้ user: rasrixoxo / pass: rasri121142x)');
      } else if (err.code === 'auth/email-already-in-use') {
        setErrorMsg('อีเมลนี้ถูกใช้งานแล้ว กรุณาเข้าสู่ระบบ');
      } else {
        setErrorMsg('เกิดข้อผิดพลาดในการเข้าสู่ระบบ/สมัครสมาชิก');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await signInWithPopup(auth, googleProvider);
      const profile = await fetchOrCreateUserProfile(
        res.user.uid,
        res.user.email || '',
        res.user.displayName || '',
        'admin',
        res.user.photoURL || undefined
      );
      onUserChanged(profile);
      onClose();
    } catch (err: any) {
      console.error('Google Sign-In Error:', err);
      setErrorMsg('ไม่สามารถเข้าสู่ระบบด้วย Google ได้');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: UserRole) => {
    if (role === 'admin') {
      onUserChanged(ADMIN_USER_PROFILE);
    } else {
      onUserChanged(STAFF_USER_PROFILE);
    }
    onClose();
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error(e);
    }
    onUserChanged(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 card-shadow border border-slate-100 relative animate-in zoom-in-95 duration-150">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        {currentUser ? (
          // Logged in User View
          <div className="flex flex-col items-center text-center py-2">
            <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-amber-100 mb-3 shadow-sm">
              <img 
                className="w-full h-full object-cover" 
                alt={currentUser.displayName} 
                src={currentUser.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'} 
              />
            </div>
            <h3 className="font-bold text-lg text-slate-800">{currentUser.displayName}</h3>
            <p className="text-xs text-slate-500 mb-2">{currentUser.email}</p>
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-[#8d4b00] rounded-full text-xs font-semibold border border-amber-200/60 mb-6">
              <span className="material-symbols-outlined text-base">
                {currentUser.role === 'admin' ? 'admin_panel_settings' : 'badge'}
              </span>
              สิทธิ์ผู้ใช้งาน: {currentUser.role === 'admin' ? 'เจ้าของร้าน (Admin)' : 'พนักงาน (Staff)'}
            </div>

            <div className="w-full space-y-2 border-t border-slate-100 pt-4">
              <button 
                onClick={handleLogout}
                className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                ออกจากระบบ
              </button>
            </div>
          </div>
        ) : (
          // Authentication Form
          <div>
            <div className="text-center mb-5">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-[#8d4b00] mx-auto mb-2">
                <span className="material-symbols-outlined text-2xl">lock</span>
              </div>
              <h3 className="font-bold text-xl text-slate-900">
                {isRegister ? 'สร้างบัญชีผู้ใช้งาน' : 'เข้าสู่ระบบ Bakery Manager'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isRegister ? 'สมัครสมาชิกใหม่และเลือกสิทธิ์ผู้ใช้งาน' : 'เข้าใช้งานระบบบันทึกคลังและยอดขาย'}
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs flex items-center gap-2">
                <span className="material-symbols-outlined text-base">error</span>
                {errorMsg}
              </div>
            )}

            {/* Google Quick Sign-In */}
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-2.5 px-4 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer mb-4"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              เข้าสู่ระบบด้วย Google
            </button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-white px-2 text-slate-400 font-semibold">หรือใช้อีเมล / บัญชีทดลอง</span>
              </div>
            </div>

            <form onSubmit={handleEmailAuth} className="space-y-3">
              {isRegister && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล/ชื่อแสดง</label>
                  <input 
                    type="text"
                    required
                    placeholder="เช่น คุณมุกมณี"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ชื่อผู้ใช้งาน (Username) หรือ อีเมล</label>
                <input 
                  type="text"
                  required
                  placeholder="เช่น rasrixoxo หรือ name@bakery.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">รหัสผ่าน</label>
                <input 
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                />
              </div>

              {isRegister && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">สิทธิ์ผู้ใช้งาน</label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8d4b00]"
                  >
                    <option value="staff">👤 พนักงานหน้าร้าน (Staff)</option>
                    <option value="admin">👑 เจ้าของร้าน/ผู้ดูแลระบบ (Admin)</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#8d4b00] hover:bg-amber-900 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer mt-2"
              >
                {loading ? 'กำลังดำเนินการ...' : isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}
              </button>
            </form>

            <div className="mt-3 text-center">
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-xs text-[#8d4b00] font-semibold hover:underline cursor-pointer"
              >
                {isRegister ? 'มีบัญชีแล้ว? เข้าสู่ระบบ' : 'ยังไม่มีบัญชี? สมัครสมาชิก'}
              </button>
            </div>

            {/* Quick Demo Login Option */}
            <div className="mt-5 pt-4 border-t border-slate-100 bg-amber-50/50 -mx-6 -mb-6 p-4 rounded-b-2xl">
              <p className="text-[11px] font-semibold text-[#8d4b00] text-center mb-2">⚡ ทดลองใช้งานด่วน (Demo Quick Login)</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('admin')}
                  className="py-2.5 px-2 bg-amber-100 hover:bg-amber-200 text-[#8d4b00] rounded-xl text-[11px] font-bold transition-colors cursor-pointer flex flex-col items-center justify-center"
                >
                  <span>👑 Admin: ราศรีตุลย์</span>
                  <span className="text-[9px] text-amber-800 font-normal">user: rasrixoxo | pass: rasri121142x</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('staff')}
                  className="py-2.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[11px] font-bold transition-colors cursor-pointer flex flex-col items-center justify-center"
                >
                  <span>👤 พนักงานหน้าร้าน</span>
                  <span className="text-[9px] text-slate-500 font-normal">สิทธิ์อ่าน & บันทึกขาย</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
