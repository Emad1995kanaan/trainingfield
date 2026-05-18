import React, { useState } from 'react';
import { useData, Company } from '../contexts/DataContext';
import { Building2, X, Plus, Phone, Mail, MapPin, Edit, Trash2 } from 'lucide-react';
import EditCompanyModal from '../components/modals/EditCompanyModal';
import ConfirmModal from '../components/modals/ConfirmModal';

export default function Companies() {
  const { companies, addCompany, deleteCompany, majors } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editCompanyId, setEditCompanyId] = useState<string | null>(null);
  const [deleteCompanyId, setDeleteCompanyId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">إدارة الشركات</h1>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors">
          <Plus className="w-4 h-4" />
          <span>إضافة شركة</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <div key={company.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-800">{company.name}</h3>
                <span className="text-sm text-blue-600 bg-blue-50 px-2 py-0.5 rounded mt-1 inline-block">{company.category}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditCompanyId(company.id)} className="p-1.5 text-amber-500 hover:bg-amber-50 rounded transition">
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setDeleteCompanyId(company.id)} 
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded transition">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-3 flex-1 mb-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="font-medium bg-slate-100 px-2 rounded">التخصصات:</span>
                <span className="truncate">
                  {company.suitableMajors && company.suitableMajors.length > 0 
                    ? company.suitableMajors.map(mid => majors.find(m => m.id === mid)?.name).filter(Boolean).join('، ')
                    : 'الكل'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="font-medium bg-slate-100 px-2 rounded">المشرف:</span>
                <span>{company.supervisor || 'غير محدد'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span dir="ltr">{company.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">{company.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{company.address}</span>
              </div>
            </div>
          </div>
        ))}
        {companies.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200 shadow-sm">
            لا توجد شركات مسجلة.
          </div>
        )}
      </div>

      {isModalOpen && (
        <AddCompanyModal onClose={() => setIsModalOpen(false)} onAdd={addCompany} />
      )}

      {editCompanyId && (
        <EditCompanyModal onClose={() => setEditCompanyId(null)} companyId={editCompanyId} />
      )}

      {deleteCompanyId && (
        <ConfirmModal 
          title="حذف الشركة"
          message="هل أنت متأكد من حذف هذه الشركة؟ سيؤدي هذا إلى حذف جميع البيانات المرتبطة بها."
          onConfirm={() => {
            deleteCompany(deleteCompanyId);
            setDeleteCompanyId(null);
          }}
          onCancel={() => setDeleteCompanyId(null)}
        />
      )}
    </div>
  );
}

function AddCompanyModal({ onClose, onAdd }: { onClose: () => void, onAdd: (c: Omit<Company, 'id'>) => void }) {
  const { majors } = useData();
  const [formData, setFormData] = useState({
    name: '', category: 'برمجيات', suitableMajors: [] as string[], supervisor: '', phone: '', email: '', address: '', notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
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
          <h3 className="font-bold text-lg text-slate-800">إضافة شركة جديدة</h3>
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
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">إضافة</button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  );
}
