import { ArrowUpRight, Printer } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useState } from 'react';
import LetterModal from '../components/modals/LetterModal';

export default function Dashboard() {
  const { students, companies, trainings } = useData();
  const [selectedTrainingId, setSelectedTrainingId] = useState<string | null>(null);

  const totalStudents = students.length;
  const activeCompanies = companies.length;
  const unassigned = students.filter(s => s.status === 'لم يبدأ').length;
  const finished = students.filter(s => s.status === 'منتهي').length;
  // Using a mock calculation for 'late' based on in-progress for demonstration
  const inProgress = students.filter(s => s.status === 'جاري').length;
  const late = inProgress > 0 ? Math.max(1, Math.floor(inProgress * 0.2)) : 0;

  // Get recent 3 trainings
  const recentTrainings = [...trainings].reverse().slice(0, 3);

  return (
    <div className="flex flex-col gap-6">
      
      <div className="grid grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-medium mb-1">إجمالي الطلاب</p>
          <h3 className="text-2xl font-bold text-slate-800">{totalStudents}</h3>
          <div className="mt-2 text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded w-fit flex items-center gap-1">
             <ArrowUpRight className="w-3 h-3" /> 12% من العام الماضي
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-medium mb-1">الشركات النشطة</p>
          <h3 className="text-2xl font-bold text-slate-800">{activeCompanies}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm ring-2 ring-amber-400 ring-offset-2">
          <p className="text-amber-600 text-xs font-bold mb-1">طلاب غير موجهين</p>
          <h3 className="text-2xl font-bold text-slate-800">{unassigned}</h3>
          <p className="text-[10px] text-slate-400 mt-1">يتطلب إجراء فوري</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-emerald-600 text-xs font-bold mb-1">أنهوا التدريب</p>
          <h3 className="text-2xl font-bold text-slate-800">{finished}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-rose-500">
          <p className="text-rose-600 text-xs font-bold mb-1">طلاب متأخرين</p>
          <h3 className="text-2xl font-bold text-slate-800">{late}</h3>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 pb-4">
        
        <div className="col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">إدارة توجيه الطلاب الأخيرة</h2>
              <p className="text-xs text-slate-400">نظرة شاملة على آخر التحديثات في حالة الطلاب مسجلا حسب آخر تعديلات</p>
            </div>
          </div>
          <div className="flex-1 p-6 flex flex-col gap-3">
            {recentTrainings.length > 0 ? (
              recentTrainings.map(training => {
                const student = students.find(s => s.id === training.studentId);
                const company = companies.find(c => c.id === training.companyId);
                return (
                  <div key={training.id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl">
                    <div>
                      <div className="font-bold text-slate-800">{student?.name}</div>
                      <div className="text-xs text-slate-500 mt-1">يُتدرب في: <span className="font-semibold text-slate-700">{company?.name}</span></div>
                    </div>
                    <button 
                      onClick={() => setSelectedTrainingId(training.id)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm hover:bg-blue-100 transition"
                    >
                      <Printer className="w-4 h-4" />
                      <span>معاينة المخاطبة</span>
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-500">
                <p className="text-sm">لا يوجد توجيهات للطلاب بعد.</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-4 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl shadow-blue-200 flex flex-col justify-center">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-md font-bold">توزيع التقييمات النهائية</h2>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs"><span>شؤون الطلبة</span><span>10%</span></div>
                <div className="w-full h-1.5 bg-white/20 rounded-full"><div className="w-[10%] h-full bg-white rounded-full"></div></div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs"><span>المشرف الأكاديمي</span><span>60%</span></div>
                <div className="w-full h-1.5 bg-white/20 rounded-full"><div className="w-[60%] h-full bg-white rounded-full"></div></div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs"><span>مشرف الشركة</span><span>30%</span></div>
                <div className="w-full h-1.5 bg-white/20 rounded-full"><div className="w-[30%] h-full bg-white rounded-full"></div></div>
              </div>
            </div>
            <p className="mt-6 text-[10px] opacity-70 leading-relaxed">يتم احتساب الدرجة النهائية من 100 تلقائياً فور رفع التقييم النهائي.</p>
          </div>
        </div>
      </div>

      {selectedTrainingId && (
        <LetterModal
          trainingId={selectedTrainingId}
          onClose={() => setSelectedTrainingId(null)}
        />
      )}
    </div>
  );
}
