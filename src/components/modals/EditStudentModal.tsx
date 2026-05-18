import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { X } from 'lucide-react';

export default function EditStudentModal({ studentId, onClose }: { studentId: string; onClose: () => void }) {
  const { students, updateStudent, majors } = useData();
  const student = students.find(s => s.id === studentId);

  const [formData, setFormData] = useState({
    name: '',
    universityId: '',
    nationalId: '',
    majorId: majors[0]?.id || '',
    course: 'تدريب ميداني',
    mobile: '',
    requiredHours: 100,
  });

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name,
        universityId: student.universityId,
        nationalId: student.nationalId,
        majorId: student.majorId,
        course: student.course || 'تدريب ميداني',
        mobile: student.mobile,
        requiredHours: student.requiredHours,
      });
    }
  }, [student]);

  if (!student) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.universityId) return;
    
    updateStudent(studentId, formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">تعديل بيانات الطالب</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الاسم <span className="text-red-500">*</span></label>
              <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الرقم الجامعي <span className="text-red-500">*</span></label>
              <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.universityId} onChange={e => setFormData({...formData, universityId: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">رقم الهوية</label>
              <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.nationalId} onChange={e => setFormData({...formData, nationalId: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">التخصص</label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.majorId} onChange={e => setFormData({...formData, majorId: e.target.value})}>
                <option value="">-- اختر التخصص --</option>
                {majors.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">المساق (مثل: تدريب ميداني 1)</label>
              <input type="text" placeholder="تدريب ميداني" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">رقم الجوال</label>
              <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">عدد الساعات المطلوبة <span className="text-red-500">*</span></label>
            <input required type="number" min="1" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.requiredHours} onChange={e => setFormData({...formData, requiredHours: Number(e.target.value)})} />
          </div>

          <div className="pt-4 flex gap-3">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">حفظ التعديلات</button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  );
}
