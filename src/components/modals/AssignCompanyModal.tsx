import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { getCompanyRecommendation } from '../../services/aiService';

export default function AssignCompanyModal({ studentId, onClose }: { studentId: string; onClose: () => void }) {
  const { companies, addTraining, students } = useData();
  const student = students.find(s => s.id === studentId);
  
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiReason, setAiReason] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    companyId: companies[0]?.id || '',
    startDate: new Date().toISOString().split('T')[0],
    hours: 100,
    isStudentChoice: false,
    notes: ''
  });

  const handleAiMatch = async () => {
    if (!student || companies.length === 0) return;
    setLoadingAi(true);
    setAiReason(null);
    try {
      const rec = await getCompanyRecommendation(student, companies);
      if (rec.recommendedCompanyId) {
        setFormData(prev => ({ ...prev, companyId: rec.recommendedCompanyId }));
        setAiReason(rec.reason);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyId) return;
    
    addTraining({
      studentId,
      ...formData,
      status: 'جاري',
      completedHours: 0
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">توجيه الطالب: {student?.name}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">الشركة</label>
              <select
                required
                className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                value={formData.companyId}
                onChange={(e) => setFormData({...formData, companyId: e.target.value})}
              >
                <option value="">-- اختر الشركة --</option>
                {companies.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={handleAiMatch}
              disabled={loadingAi}
              className="bg-purple-600 hover:bg-purple-700 text-white p-2.5 rounded-lg transition-colors flex items-center justify-center min-w-[46px]"
              title="اقتراح ذكاء اصطناعي"
            >
              {loadingAi ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            </button>
          </div>

          {aiReason && (
            <div className="p-3 bg-purple-50 border border-purple-100 rounded-lg text-xs text-purple-700 leading-relaxed animate-in fade-in slide-in-from-top-1">
              <span className="font-bold block mb-1">توصية الذكاء الاصطناعي:</span>
              {aiReason}
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">تاريخ البداية</label>
              <input
                required
                type="date"
                className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">عدد الساعات</label>
              <input
                required
                type="number"
                className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                value={formData.hours}
                onChange={(e) => setFormData({...formData, hours: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="studentChoice"
              className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
              checked={formData.isStudentChoice}
              onChange={(e) => setFormData({...formData, isStudentChoice: e.target.checked})}
            />
            <label htmlFor="studentChoice" className="text-sm text-slate-700">هل الطالب اختار الشركة؟</label>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ملاحظات</label>
            <textarea
              className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-20 resize-none"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            />
          </div>

          <div className="pt-2 flex gap-3">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">
              حفظ وتوجيه
            </button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
