import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { X, Check } from 'lucide-react';

export default function FinishTrainingModal({ trainingId, onClose }: { trainingId: string; onClose: () => void }) {
  const { trainings, updateTraining } = useData();
  const training = trainings.find(t => t.id === trainingId);
  const [completedHours, setCompletedHours] = useState(training?.hours || 50);

  if (!training) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateTraining(trainingId, {
      status: 'مكتمل',
      completedHours: completedHours
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">إنهاء التدريب في الشركة</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">الساعات المنجزة الفعلية</label>
            <input
              required
              type="number"
              min="0"
              className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={completedHours}
              onChange={(e) => setCompletedHours(Number(e.target.value))}
            />
          </div>

          <div className="pt-4 flex gap-3">
            <button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
              <Check className="w-5 h-5" /> اعتماد الساعات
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
