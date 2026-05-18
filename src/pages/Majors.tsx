import React, { useState } from 'react';
import { useData, Major } from '../contexts/DataContext';
import { GraduationCap, Plus, X, Edit, Trash2 } from 'lucide-react';
import ConfirmModal from '../components/modals/ConfirmModal';

export default function Majors() {
  const { majors, addMajor, updateMajor, deleteMajor } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editMajorId, setEditMajorId] = useState<string | null>(null);
  const [deleteMajorId, setDeleteMajorId] = useState<string | null>(null);

  const majorToEdit = editMajorId ? majors.find(m => m.id === editMajorId) : null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">إدارة التخصصات</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors">
          <Plus className="w-4 h-4" />
          <span>إضافة تخصص</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden max-w-2xl flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider sticky top-0">
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 w-16 text-center">#</th>
                <th className="px-6 py-4">اسم التخصص</th>
                <th className="px-6 py-4 w-24">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {majors.map((major, idx) => (
                <tr key={major.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-slate-500 font-mono text-center">{idx + 1}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-slate-400" />
                      {major.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setEditMajorId(major.id)}
                        className="text-amber-500 bg-amber-50 p-1.5 rounded hover:bg-amber-100 transition">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setDeleteMajorId(major.id)}
                        className="text-red-500 bg-red-50 p-1.5 rounded hover:bg-red-100 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <AddMajorModal onClose={() => setIsModalOpen(false)} onAdd={addMajor} />
      )}
      
      {majorToEdit && (
        <EditMajorModal 
          major={majorToEdit} 
          onClose={() => setEditMajorId(null)} 
          onEdit={(m) => updateMajor(majorToEdit.id, m)} 
        />
      )}

      {deleteMajorId && (
        <ConfirmModal 
          title="حذف التخصص"
          message="هل أنت متأكد من حذف هذا التخصص؟ لا يمكن التراجع عن هذه العملية."
          onConfirm={() => {
            deleteMajor(deleteMajorId);
            setDeleteMajorId(null);
          }}
          onCancel={() => setDeleteMajorId(null)}
        />
      )}
    </div>
  );
}

function AddMajorModal({ onClose, onAdd }: { onClose: () => void, onAdd: (m: Omit<Major, 'id'>) => void }) {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">إضافة تخصص جديد</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">اسم التخصص <span className="text-red-500">*</span></label>
             <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={name} onChange={e => setName(e.target.value)} />
          </div>

          <div className="pt-2 flex gap-3">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">حفظ</button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditMajorModal({ major, onClose, onEdit }: { major: Major, onClose: () => void, onEdit: (m: Partial<Major>) => void }) {
  const [name, setName] = useState(major.name);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onEdit({ name });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">تعديل التخصص</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">اسم التخصص <span className="text-red-500">*</span></label>
             <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={name} onChange={e => setName(e.target.value)} />
          </div>

          <div className="pt-2 flex gap-3">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">حفظ التعديلات</button>
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  );
}
