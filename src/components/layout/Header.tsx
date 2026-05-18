import { Search, Plus, Bell } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function Header() {
  const navigate = useNavigate();
  
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-sm z-10 shrink-0">
      <div className="flex items-center bg-slate-100 px-4 py-2 rounded-full w-96">
        <Search className="w-4 h-4 text-slate-400 ml-2" />
        <input type="text" placeholder="البحث عن طالب، شركة أو تقرير..." className="bg-transparent border-none focus:ring-0 text-sm w-full outline-none" />
      </div>
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/students')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-blue-700">
          <Plus className="w-4 h-4" />
          <span>إضافة تدريب جديد</span>
        </button>
        <div className="w-px h-6 bg-slate-200 mx-2"></div>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}
