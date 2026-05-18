import React, { useState, useEffect } from 'react';
import { useData, Visit } from '../contexts/DataContext';
import { Plus, X, MapPin, Calendar, CheckSquare, Edit, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import ConfirmModal from '../components/modals/ConfirmModal';

export default function FieldVisits() {
  const { visits, addVisit, updateVisit, deleteVisit, students, companies } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editVisitId, setEditVisitId] = useState<string | null>(null);
  const [deleteVisitId, setDeleteVisitId] = useState<string | null>(null);

  const visitToEdit = editVisitId ? visits.find(v => v.id === editVisitId) : null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">الزيارات الميدانية</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors">
          <Plus className="w-4 h-4" />
          <span>توثيق زيارة</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider sticky top-0 z-10">
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4">التاريخ</th>
                <th className="px-6 py-4">الشركة</th>
                <th className="px-6 py-4">الطالب</th>
                <th className="px-6 py-4">الأداء</th>
                <th className="px-6 py-4">الالتزام</th>
                <th className="px-6 py-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {visits.map((visit) => {
                const company = companies.find(c => c.id === visit.companyId);
                const student = students.find(s => s.id === visit.studentId);
                return (
                  <tr key={visit.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">
                      <div className="flex items-center gap-2">
                         <Calendar className="w-4 h-4 text-slate-400" />
                         <span dir="ltr">{format(new Date(visit.date), 'dd/MM/yyyy')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        {company?.name || 'غير معروف'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{student?.name || 'غير معروف'}</td>
                    <td className="px-6 py-4">
                      <span className="status-badge bg-slate-100 text-slate-700">{visit.performance}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="status-badge bg-slate-100 text-slate-700">{visit.commitment}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => setEditVisitId(visit.id)} className="p-1.5 text-amber-500 bg-amber-50 rounded hover:bg-amber-100 transition">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeleteVisitId(visit.id)}
                          className="p-1.5 text-red-500 bg-red-50 rounded hover:bg-red-100 transition">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {visits.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">لا توجد زيارات ميدانية موثقة.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <AddVisitModal onClose={() => setIsModalOpen(false)} onAdd={addVisit} />
      )}

      {visitToEdit && (
        <EditVisitModal 
          visit={visitToEdit} 
          onClose={() => setEditVisitId(null)} 
          onEdit={(v) => updateVisit(visitToEdit.id, v)} 
        />
      )}

      {deleteVisitId && (
        <ConfirmModal 
          title="حذف الزيارة"
          message="هل أنت متأكد من حذف هذه الزيارة؟"
          onConfirm={() => {
            deleteVisit(deleteVisitId);
            setDeleteVisitId(null);
          }}
          onCancel={() => setDeleteVisitId(null)}
        />
      )}
    </div>
  );
}

function AddVisitModal({ onClose, onAdd }: { onClose: () => void, onAdd: (v: Omit<Visit, 'id'>) => void }) {
  const { students, companies } = useData();
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    companyId: companies[0]?.id || '',
    studentId: students[0]?.id || '',
    performance: 'ممتاز',
    commitment: 'ممتاز',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyId || !formData.studentId) return alert('الرجاء تعبئة الحقوق المطلوبة');
    onAdd(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">توثيق زيارة ميدانية</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الشركة <span className="text-red-500">*</span></label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.companyId} onChange={e => setFormData({...formData, companyId: e.target.value})}>
                <option value="">-- اختر --</option>
                {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الطالب <span className="text-red-500">*</span></label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.studentId} onChange={e => setFormData({...formData, studentId: e.target.value})}>
                 <option value="">-- اختر --</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">تاريخ الزيارة <span className="text-red-500">*</span></label>
               <input required type="date" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">أداء الطالب</label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.performance} onChange={e => setFormData({...formData, performance: e.target.value})}>
                <option value="ممتاز">ممتاز</option>
                <option value="جيد جداً">جيد جداً</option>
                <option value="جيد">جيد</option>
                <option value="مقبول">مقبول</option>
                <option value="ضعيف">ضعيف</option>
              </select>
            </div>
          </div>
          
           <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الالتزام بالدوام</label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.commitment} onChange={e => setFormData({...formData, commitment: e.target.value})}>
                <option value="ممتاز">ممتاز</option>
                <option value="جيد جداً">جيد جداً</option>
                <option value="جيد">جيد</option>
                <option value="مقبول">مقبول</option>
                <option value="ضعيف">ضعيف</option>
              </select>
            </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ملاحظات عامة</label>
            <textarea className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-20 resize-none" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
          </div>

          <div className="pt-4 flex gap-3">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">حفظ</button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditVisitModal({ visit, onClose, onEdit }: { visit: Visit, onClose: () => void, onEdit: (v: Partial<Visit>) => void }) {
  const { students, companies } = useData();
  const [formData, setFormData] = useState({
    date: visit.date,
    companyId: visit.companyId,
    studentId: visit.studentId,
    performance: visit.performance,
    commitment: visit.commitment,
    notes: visit.notes
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyId || !formData.studentId) return alert('الرجاء تعبئة الحقوق المطلوبة');
    onEdit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">تعديل الزيارة الميدانية</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الشركة <span className="text-red-500">*</span></label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.companyId} onChange={e => setFormData({...formData, companyId: e.target.value})}>
                <option value="">-- اختر --</option>
                {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الطالب <span className="text-red-500">*</span></label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.studentId} onChange={e => setFormData({...formData, studentId: e.target.value})}>
                 <option value="">-- اختر --</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">تاريخ الزيارة <span className="text-red-500">*</span></label>
               <input required type="date" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">أداء الطالب</label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.performance} onChange={e => setFormData({...formData, performance: e.target.value})}>
                <option value="ممتاز">ممتاز</option>
                <option value="جيد جداً">جيد جداً</option>
                <option value="جيد">جيد</option>
                <option value="مقبول">مقبول</option>
                <option value="ضعيف">ضعيف</option>
              </select>
            </div>
          </div>
          
           <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الالتزام بالدوام</label>
              <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.commitment} onChange={e => setFormData({...formData, commitment: e.target.value})}>
                <option value="ممتاز">ممتاز</option>
                <option value="جيد جداً">جيد جداً</option>
                <option value="جيد">جيد</option>
                <option value="مقبول">مقبول</option>
                <option value="ضعيف">ضعيف</option>
              </select>
            </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ملاحظات عامة</label>
            <textarea className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-20 resize-none" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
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
