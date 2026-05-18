import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router';
import { LogIn } from 'lucide-react';

export default function Login() {
  const { user, login, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50">جاري التحميل...</div>;
  if (user) return <Navigate to="/" />;

  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">نظام التدريب الميداني</h1>
          <p className="text-slate-500 mt-2">قم بتسجيل الدخول للمتابعة</p>
        </div>
        
        <button
          onClick={login}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors shadow-sm flex justify-center items-center gap-2"
        >
          <span>تسجيل الدخول بحساب Google</span>
        </button>

        <div className="mt-6 text-sm text-center text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">
          ملاحظة: إذا لم ينجح التسجيل باستخدام Google، سيتم استخدام حساب تجريبي (Mock User) للوصول إلى النظام.
        </div>
      </div>
    </div>
  );
}
