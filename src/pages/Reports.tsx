import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Download, FileBarChart, Award } from 'lucide-react';
import { utils, writeFile } from 'xlsx-js-style';
import ExportGradesModal from '../components/modals/ExportGradesModal';

export default function Reports() {
  const { students, companies, trainings } = useData();
  const [isExportGradesOpen, setIsExportGradesOpen] = useState(false);

  const exportStudents = () => {
    const data = students.map(s => ({
      'الاسم': s.name,
      'الرقم الجامعي': s.universityId,
      'رقم الهوية': s.nationalId,
      'الجوال': s.mobile,
      'المساق': s.course || 'تدريب ميداني',
      'الساعات المطلوبة': s.requiredHours,
      'الحالة': s.status
    }));
    const ws = utils.json_to_sheet(data);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'الطلاب');
    writeFile(wb, 'الطلاب.xlsx');
  };

  const exportCompanies = () => {
     const data = companies.map(c => ({
      'الاسم': c.name,
      'التصنيف': c.category,
      'المشرف': c.supervisor,
      'الجوال': c.phone,
      'العنوان': c.address,
    }));
    const ws = utils.json_to_sheet(data);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'الشركات');
    writeFile(wb, 'الشركات.xlsx');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">التقارير والإحصائيات</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                 <FileBarChart className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="font-bold text-lg text-slate-800">تقارير الطلاب</h3>
                 <p className="text-sm text-slate-500">تصدير بيانات الطلاب المسجلين وحالتهم</p>
               </div>
            </div>
          </div>
          <button onClick={exportStudents} className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition-colors">
            <Download className="w-4 h-4" /> تصدير إلى Excel
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                 <FileBarChart className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="font-bold text-lg text-slate-800">تقارير الشركات</h3>
                 <p className="text-sm text-slate-500">تصدير بيانات الشركات وأماكن التدريب</p>
               </div>
            </div>
          </div>
          <button onClick={exportCompanies} className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition-colors">
            <Download className="w-4 h-4" /> تصدير إلى Excel
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                 <Award className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="font-bold text-lg text-slate-800">تقارير العلامات</h3>
                 <p className="text-sm text-slate-500">تقييمات الطلاب لكل تخصص ومساق</p>
               </div>
            </div>
          </div>
          <button onClick={() => setIsExportGradesOpen(true)} className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition-colors">
            <Download className="w-4 h-4" /> تصدير إلى Excel
          </button>
        </div>

      </div>

      {isExportGradesOpen && (
        <ExportGradesModal onClose={() => setIsExportGradesOpen(false)} />
      )}
    </div>
  );
}
