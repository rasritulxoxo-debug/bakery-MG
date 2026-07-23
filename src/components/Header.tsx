import React, { useState } from 'react';
import { NotificationItem, UserProfile } from '../types';

interface HeaderProps {
  title: string;
  notifications: NotificationItem[];
  currentUser: UserProfile | null;
  onOpenLoginModal: () => void;
  onMarkNotificationRead: (id: string) => void;
  onExportExcel: () => void;
  onExportPDF: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  notifications, 
  currentUser,
  onOpenLoginModal,
  onMarkNotificationRead,
  onExportExcel,
  onExportPDF
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="w-full top-0 sticky shadow-sm bg-[#f8f9ff] z-40 flex items-center justify-between px-4 h-16 border-b border-slate-200/60">
      <div className="flex items-center gap-3">
        <button 
          onClick={onOpenLoginModal}
          className="w-10 h-10 rounded-full bg-amber-100 overflow-hidden ring-2 ring-[#8d4b00]/20 hover:scale-105 transition-transform cursor-pointer relative"
          title={currentUser ? `ผู้ใช้: ${currentUser.displayName}` : 'เข้าสู่ระบบ'}
        >
          <img 
            className="w-full h-full object-cover" 
            alt={currentUser?.displayName || 'User Profile'} 
            src={currentUser?.photoURL || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAifXB8BmPnfqtv_bHoEJlDkY3yvpFbhJmlNHFc2-2EmPyYENjk3P57Oy9Z6pkGpLQqNH2A13VqsLPOVvbgPrqwEClvq-KhP06T61iiqynF6hKA1bwD5tYTxa-A6W3fTOo4TZgITcHLs7M9dwbTIgCKKLGqKMGCIIGCEC0j3JnPVVJpv2r9yCVGwTxPhQD9aIJv9J1txWhfp0Om3R6gL-vOm9Rjw-gqqcQO1wt99AjXvSV0waFHX0dL'} 
          />
        </button>
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="font-bold text-base sm:text-lg text-[#8d4b00] tracking-tight">{title}</h1>
            {currentUser && (
              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full border ${
                currentUser.role === 'admin' ? 'bg-amber-100 text-[#8d4b00] border-amber-300' : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}>
                {currentUser.role === 'admin' ? 'Admin' : 'Staff'}
              </span>
            )}
          </div>
          <p className="text-[10px] text-slate-500 hidden sm:block">
            {currentUser ? `ยินดีต้อนรับ ${currentUser.displayName}` : 'คลิกโปรไฟล์เพื่อเข้าสู่ระบบ'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {/* Quick Export Buttons */}
        <button
          onClick={onExportExcel}
          className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-[#006c49] border border-emerald-200 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          title="ส่งออกรายงาน Excel"
        >
          <span className="material-symbols-outlined text-base">table_chart</span>
          <span className="hidden md:inline">Excel</span>
        </button>

        <button
          onClick={onExportPDF}
          className="px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-[#8d4b00] border border-amber-200 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          title="พิมพ์/ดาวน์โหลด PDF"
        >
          <span className="material-symbols-outlined text-base">picture_as_pdf</span>
          <span className="hidden md:inline">PDF</span>
        </button>

        {/* Login / Auth Button */}
        <button
          onClick={onOpenLoginModal}
          className="p-1.5 sm:px-3 sm:py-1.5 bg-white hover:bg-amber-50 border border-amber-200 text-[#8d4b00] rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
        >
          <span className="material-symbols-outlined text-lg">
            {currentUser ? 'account_circle' : 'login'}
          </span>
          <span className="hidden sm:inline">
            {currentUser ? currentUser.displayName.split(' ')[0] : 'เข้าสู่ระบบ'}
          </span>
        </button>

        {/* Notifications Icon */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 flex items-center justify-center text-[#8d4b00] hover:bg-amber-50 transition-all rounded-full active:scale-95 relative cursor-pointer"
            title="การแจ้งเตือน"
          >
            <span className="material-symbols-outlined text-2xl">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white animate-pulse" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-3 bg-amber-50/50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#8d4b00] text-sm">notifications</span>
                  <span className="font-bold text-slate-800 text-xs">การแจ้งเตือน</span>
                </div>
                {unreadCount > 0 && (
                  <span className="text-[10px] bg-amber-200 text-[#8d4b00] font-bold px-2 py-0.5 rounded-full">
                    ใหม่ {unreadCount}
                  </span>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-500 text-xs">ไม่มีการแจ้งเตือน</div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => onMarkNotificationRead(notif.id)}
                      className={`p-3 hover:bg-slate-50 transition-colors cursor-pointer flex gap-2.5 ${!notif.read ? 'bg-amber-50/30' : ''}`}
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        notif.type === 'alert' ? 'bg-red-100 text-red-600' :
                        notif.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        <span className="material-symbols-outlined text-xs">
                          {notif.type === 'alert' ? 'warning' : notif.type === 'success' ? 'check_circle' : 'info'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-xs font-semibold ${!notif.read ? 'text-slate-900' : 'text-slate-600'}`}>
                            {notif.title}
                          </p>
                          <span className="text-[9px] text-slate-400">{notif.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{notif.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
