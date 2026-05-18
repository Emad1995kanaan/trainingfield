import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { X } from 'lucide-react';

export default function EditCompanyModal({ companyId, onClose }: { companyId: string; onClose: () => void }) {
  const { companies, updateCompany, majors } = useData();
  const company = companies.find(c => c.id === companyId);

  const [formData, setFormData] = useState({
    name: '', category: 'برمجيات', suitableMajors: [] as string[], supervisor: '', phone: '', email: '', address: '', notes: ''
  });

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name,
        category: company.category,
        suitableMajors: company.suitableMajors || [],
        supervisor: company.supervisor || '',
        phone: company.phone || '',
        email: company.email || '',
        address: company.address || '',
        notes: company.notes || ''
      });
    }
  }, [company]);

  if (!company) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompany(companyId, formData);
    onClose();
  };

  const toggleMajor = (id: string) => {
    setFormData(prev => ({
      ...prev,
      suitableMajors: prev.suitableMajors.includes(id) 
        ? prev.suitableMajors.filter(m => m !== id)
        : [...prev.suitableMajors, id]
    }));
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b border-slate-100 shrink-0">
          <h3 className="font-bold text-lg text-slate-800">تعديل بيانات الشركة</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">اسم الشركة <span className="text-red-500">*</span></label>
              <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">التصنيف</label>
              <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="برمجيات">برمجيات</option>
                <option value="شبكات">شبكات</option>
                <option value="تصميم">تصميم</option>
                <option value="أمن سيبراني">أمن سيبراني</option>
                <option value="أخرى">أخرى</option>
              </select>
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">التخصصات المناسبة</label>
             <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
               {majors.map(m => (
                 <label key={m.id} className="flex items-center gap-2 cursor-pointer">
                   <input 
                     type="checkbox" 
                     className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                     checked={formData.suitableMajors.includes(m.id)}
                     onChange={() => toggleMajor(m.id)}
                   />
                   <span className="text-sm text-slate-700">{m.name}</span>
                 </label>
               ))}
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">اسم المشرف</label>
              <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.supervisor} onChange={e => setFormData({...formData, supervisor: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الهاتف</label>
              <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">البريد الإلكتروني</label>
              <input type="email" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">العنوان</label>
              <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ملاحظات</label>
            <textarea className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-24 resize-none" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
          </div>

          <div className="pt-4 flex gap-3 shrink-0">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">حفظ التعديلات</button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  );
}
