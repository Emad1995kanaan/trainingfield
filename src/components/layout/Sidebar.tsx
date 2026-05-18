import { NavLink } from 'react-router';
import { LayoutDashboard, Users, GraduationCap, Building2, MapPin, FileBarChart, User as UserIcon, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const NAV_ITEMS = [
  { path: '/', label: 'لوحة التحكم', icon: LayoutDashboard },
  { path: '/students', label: 'الطلاب', icon: Users },
  { path: '/majors', label: 'التخصصات', icon: GraduationCap },
  { path: '/companies', label: 'الشركات', icon: Building2 },
  { path: '/visits', label: 'الزيارات الميدانية', icon: MapPin },
  { path: '/reports', label: 'التقارير', icon: FileBarChart },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col flex-shrink-0">
      <div className="p-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-xl">T</div>
          <h1 className="text-xl font-bold tracking-tight">نظام التدريب</h1>
        </div>
        <p className="text-slate-400 text-xs mt-1 font-medium">منصة المنسق الأكاديمي</p>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white font-medium shadow-lg shadow-blue-900/20'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
            <UserIcon className="w-6 h-6 text-slate-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{user?.displayName || 'مستخدم'}</span>
            <span className="text-[10px] text-slate-400">المنسق الأكاديمي</span>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full py-2 text-xs font-semibold bg-slate-800 rounded-lg border border-slate-700 hover:bg-slate-700 transition-all flex justify-center items-center gap-2">
          <LogOut className="w-4 h-4" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}
