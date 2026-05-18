import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { X, CheckCircle, Upload } from 'lucide-react';

export default function EvaluateModal({ studentId, onClose }: { studentId: string; onClose: () => void }) {
  const { addEvaluation, updateEvaluation, updateStudentStatus, evaluations } = useData();
  const existingEval = evaluations.find(e => e.studentId === studentId);
  
  const [formData, setFormData] = useState({
    affairsMark: 0,
    supervisorMark: 0,
    companyMark: 0,
  });

  useEffect(() => {
    if (existingEval) {
      setFormData({
        affairsMark: existingEval.affairsMark,
        supervisorMark: existingEval.supervisorMark,
        companyMark: existingEval.companyMark,
      });
    }
  }, [existingEval]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = formData.affairsMark + formData.supervisorMark + formData.companyMark;
    if (existingEval) {
      updateEvaluation(existingEval.id, {
        ...formData,
        total
      });
    } else {
      addEvaluation({
        studentId,
        ...formData,
        total
      });
      updateStudentStatus(studentId, 'منتهي');
    }
    onClose();
  };

  const total = formData.affairsMark + formData.supervisorMark + formData.companyMark;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">تقييم الطالب النهائي</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          
          <div className="space-y-4">
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">علامة شؤون الطلبة (من 10)</label>
               <input required type="number" min="0" max="10" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500" value={formData.affairsMark} onChange={e => setFormData({...formData, affairsMark: Number(e.target.value)})} />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">علامة المشرف الأكاديمي (من 60)</label>
               <input required type="number" min="0" max="60" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500" value={formData.supervisorMark} onChange={e => setFormData({...formData, supervisorMark: Number(e.target.value)})} />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">علامة مشرف الشركة (من 30)</label>
               <input required type="number" min="0" max="30" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500" value={formData.companyMark} onChange={e => setFormData({...formData, companyMark: Number(e.target.value)})} />
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-6 flex justify-between items-center">
            <span className="font-bold text-slate-700">المجموع النهائي:</span>
            <span className={`text-2xl font-bold ${total >= 60 ? 'text-emerald-600' : 'text-red-600'}`}>{total} / 100</span>
          </div>

          {!existingEval && (
            <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg flex items-start gap-3 mt-4 text-orange-800 text-sm">
               <Upload className="w-5 h-5 shrink-0" />
               <p>تأكد من استلام ورقة التقييم النهائية واحتفاظك بنسخة منها بعد إنهاء حالة الطالب.</p>
            </div>
          )}

          <div className="pt-4 flex gap-3">
            <button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" /> {existingEval ? 'تحديث التقييم' : 'إنهاء التدريب وتقييم'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
