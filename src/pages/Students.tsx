import React, { useState, useRef } from 'react';
import { useData } from '../contexts/DataContext';
import { read, utils, writeFile } from 'xlsx';
import { Plus, Upload, FileText, CheckCircle, Clock, Award, Download, Trash2, Edit } from 'lucide-react';
import AssignCompanyModal from '../components/modals/AssignCompanyModal';
import LetterModal from '../components/modals/LetterModal';
import EvaluateModal from '../components/modals/EvaluateModal';
import AddStudentModal from '../components/modals/AddStudentModal';
import ConfirmModal from '../components/modals/ConfirmModal';

import FinishTrainingModal from '../components/modals/FinishTrainingModal';

import EditStudentModal from '../components/modals/EditStudentModal';

export default function Students() {
  const { students, addStudent, deleteStudent, trainings, deleteTraining, companies, majors, addMajor } = useData();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [letterTrainingId, setLetterTrainingId] = useState<string | null>(null);
  const [evaluateStudentId, setEvaluateStudentId] = useState<string | null>(null);
  const [finishTrainingId, setFinishTrainingId] = useState<string | null>(null);
  const [editStudentId, setEditStudentId] = useState<string | null>(null);
  const [deleteStudentId, setDeleteStudentId] = useState<string | null>(null);
  const [deleteTrainingId, setDeleteTrainingId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filterMajorId, setFilterMajorId] = useState<string>('all');
  const [filterCourse, setFilterCourse] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'current' | 'completed'>('current');

  const tabStudents = students.filter(s => activeTab === 'current' ? s.status !== 'منتهي' : s.status === 'منتهي');

  let filteredStudents = filterMajorId === 'all' 
    ? tabStudents 
    : tabStudents.filter(s => s.majorId === filterMajorId);
    
  if (filterCourse !== 'all') {
    filteredStudents = filteredStudents.filter(s => (s.course || 'تدريب ميداني') === filterCourse);
  }

  const uniqueCourses = Array.from(new Set(students.map(s => s.course || 'تدريب ميداني').filter(Boolean)));
  if (!uniqueCourses.includes('تدريب ميداني 1')) uniqueCourses.push('تدريب ميداني 1');
  if (!uniqueCourses.includes('تدريب ميداني 2')) uniqueCourses.push('تدريب ميداني 2');
  if (!uniqueCourses.includes('تدريب ميداني')) uniqueCourses.push('تدريب ميداني');


  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = utils.sheet_to_json(ws);
      

      const processStudents = async () => {
        const majorMap = new Map<string, string>();
        majors.forEach(m => majorMap.set(m.name.trim(), m.id));

        let successCount = 0;
        let failCount = 0;

        for (const row of (data as any[])) {
          try {
            const name = String(row['الاسم'] || '').trim();
            if (!name) continue; // Skip empty rows

            const majorName = String(row['التخصص'] || '').trim() || 'عام';
            
            let finalMajorId = majorMap.get(majorName);
            if (!finalMajorId) {
              try {
                finalMajorId = await addMajor({ name: majorName });
                majorMap.set(majorName, finalMajorId);
              } catch (err) {
                console.error(`Failed to add major: ${majorName}`, err);
                continue; // Can't add student without major
              }
            }

            const universityId = String(row['الرقم الجامعي'] || '').trim();
            const cleanUniversityId = universityId.replace(/[^a-zA-Z0-9_\-]/g, '');

            await addStudent({
              name,
              universityId: universityId, // Keep original for data
              nationalId: String(row['رقم الهوية'] || '').trim(),
              majorId: finalMajorId,
              mobile: String(row['رقم الجوال'] || '').trim(),
              course: String(row['المساق'] || '').trim() || 'تدريب ميداني',
              requiredHours: Number(row['عدد الساعات المطلوبة']) || 100,
              status: 'لم يبدأ',
            });
            successCount++;
          } catch (err) {
            console.error('Failed to import student row:', row, err);
            failCount++;
          }
        }
        
        alert(`تم استيراد ${successCount} طلاب بنجاح ${failCount > 0 ? `وفشل ${failCount}` : ''}`);
      };

      processStudents();
    };
    reader.readAsBinaryString(file);
  };

  const downloadTemplate = () => {
    const ws = utils.json_to_sheet([
      {
        'الاسم': 'أحمد محمد',
        'الرقم الجامعي': '1200000',
        'رقم الهوية': '900000000',
        'التخصص': majors[0]?.name || 'هندسة حاسوب',
        'المساق': 'تدريب ميداني 1',
        'رقم الجوال': '0599000000',
        'عدد الساعات المطلوبة': 100
      }
    ]);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, "الطلاب");
    writeFile(wb, "students_template.xlsx");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800">إدارة الطلاب</h1>
        
        <div className="flex gap-3">
          <button 
             onClick={downloadTemplate}
            className="bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            <span>تحميل قالب الطلاب</span>
          </button>
          <input type="file" ref={fileInputRef} className="hidden" accept=".xlsx, .xls" onChange={handleFileUpload} />
          <button 
             onClick={() => fileInputRef.current?.click()}
            className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors shadow-sm">
            <Upload className="w-4 h-4" />
            <span>استيراد Excel</span>
          </button>
          <button 
             onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 border border-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            <span>إضافة طالب</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex gap-4">
            <button 
              className={`font-bold pb-2 transition-colors border-b-2 ${activeTab === 'current' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              onClick={() => setActiveTab('current')}
            >
              الطلاب الحاليين
            </button>
            <button 
              className={`font-bold pb-2 transition-colors border-b-2 ${activeTab === 'completed' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              onClick={() => setActiveTab('completed')}
            >
              الطلاب المكتملين
            </button>
          </div>
          <div className="flex gap-2">
            <select
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl text-sm min-w-[150px]"
            >
              <option value="all">جميع المساقات</option>
              {uniqueCourses.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={filterMajorId}
              onChange={(e) => setFilterMajorId(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl text-sm min-w-[200px]"
            >
              <option value="all">جميع التخصصات</option>
              {majors.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider sticky top-0 z-10">
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4">الاسم</th>
                <th className="px-6 py-4">الرقم الجامعي</th>
                <th className="px-6 py-4">التخصص</th>
                <th className="px-6 py-4">المساق</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4">خطة التدريب</th>
                <th className="px-6 py-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student) => {
                const studentTrainings = trainings.filter(t => t.studentId === student.id);
                const totalCompletedHours = studentTrainings.filter(t => t.status === 'مكتمل').reduce((sum, t) => sum + (t.completedHours || 0), 0);
                const studentMajor = majors.find(m => m.id === student.majorId);

                return (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800">{student.name}</td>
                  <td className="px-6 py-4 text-slate-500">{student.universityId}</td>
                  <td className="px-6 py-4 text-slate-500">{studentMajor?.name || '-'}</td>
                  <td className="px-6 py-4">
                     <span className="inline-flex px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded font-medium">
                       {student.course || 'تدريب ميداني'}
                     </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`status-badge
                      ${student.status === 'منتهي' ? 'bg-emerald-50 text-emerald-600' :
                        student.status === 'جاري' ? 'bg-blue-50 text-blue-600' : 
                        'bg-slate-100 text-slate-600'}`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[10px] font-bold text-slate-800 mb-1">
                      {totalCompletedHours} / {student.requiredHours} ساعة منجزة
                    </div>
                    <div className="w-40 h-1.5 bg-slate-100 rounded-full overflow-hidden mb-2">
                       <div 
                         className={`h-full ${totalCompletedHours >= student.requiredHours ? 'bg-emerald-500' : 'bg-blue-500'}`} 
                         style={{width: `${Math.min(100, (totalCompletedHours/student.requiredHours)*100)}%`}}>
                       </div>
                    </div>
                    <div className="space-y-1">
                      {studentTrainings.map(t => {
                        const comp = companies.find(c => c.id === t.companyId);
                        return (
                        <div key={t.id} className="flex flex-col gap-1 py-1 border-b border-slate-50 last:border-0 text-[11px]">
                          <div className="flex items-center justify-between text-slate-500 w-full mb-1">
                            <span className="truncate font-medium">{comp?.name}</span>
                            <span className="font-bold text-slate-700 bg-slate-100 px-1 py-0.5 rounded">{t.status === 'مكتمل' ? `${t.completedHours}س (مكتمل)` : `${t.hours}س (مطلوب)`}</span>
                          </div>
                          <div className="flex gap-2">
                            {t.status !== 'مكتمل' && (
                              <button onClick={() => setFinishTrainingId(t.id)} className="text-emerald-600 hover:bg-emerald-50 px-1.5 py-0.5 rounded transition font-bold flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> إنهاء
                              </button>
                            )}
                            <button onClick={() => setLetterTrainingId(t.id)} className="text-blue-600 hover:bg-blue-50 px-1.5 py-0.5 rounded transition font-bold flex items-center gap-1">
                              <FileText className="w-3 h-3" /> كتاب
                            </button>
                            <button 
                              onClick={() => setDeleteTrainingId(t.id)} 
                              className="text-red-500 hover:bg-red-50 px-1.5 py-0.5 rounded transition font-bold flex items-center gap-1 mr-auto">
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        )
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex gap-2">
                        {student.status !== 'منتهي' && (
                          <button 
                            onClick={() => setSelectedStudent(student.id)}
                            className="text-blue-600 bg-blue-50 px-2 py-1.5 rounded inline-flex items-center gap-1 font-bold hover:bg-blue-100 transition whitespace-nowrap text-xs flex-1 justify-center">
                            <Plus className="w-3.5 h-3.5" />
                            توجيه للتدريب
                          </button>
                        )}
                        <button 
                          onClick={() => setEditStudentId(student.id)}
                          className="text-amber-500 bg-amber-50 p-1.5 rounded hover:bg-amber-100 transition">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeleteStudentId(student.id)}
                          className="text-red-500 bg-red-50 p-1.5 rounded hover:bg-red-100 transition">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {(totalCompletedHours >= student.requiredHours || student.status === 'منتهي') && (
                        <button 
                          onClick={() => setEvaluateStudentId(student.id)}
                          className="text-emerald-600 bg-emerald-50 px-2 py-1.5 rounded inline-flex items-center gap-1 font-bold hover:bg-emerald-100 transition whitespace-nowrap text-xs mt-1 justify-center">
                          <Award className="w-3.5 h-3.5" />
                          {student.status === 'منتهي' ? 'تعديل التقييم' : 'تقييم نهائي'}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )})}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">لا يوجد طلاب مطابقين. قم باستيراد ملف Excel أو تغيير الفلتر.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedStudent && (
        <AssignCompanyModal 
          studentId={selectedStudent} 
          onClose={() => setSelectedStudent(null)} 
        />
      )}

      {letterTrainingId && (
        <LetterModal 
          trainingId={letterTrainingId} 
          onClose={() => setLetterTrainingId(null)} 
        />
      )}

      {evaluateStudentId && (
        <EvaluateModal 
          studentId={evaluateStudentId} 
          onClose={() => setEvaluateStudentId(null)} 
        />
      )}

      {finishTrainingId && (
        <FinishTrainingModal 
          trainingId={finishTrainingId} 
          onClose={() => setFinishTrainingId(null)} 
        />
      )}

      {isAddModalOpen && (
        <AddStudentModal 
          onClose={() => setIsAddModalOpen(false)} 
        />
      )}

      {editStudentId && (
        <EditStudentModal 
          studentId={editStudentId} 
          onClose={() => setEditStudentId(null)} 
        />
      )}

      {deleteStudentId && (
        <ConfirmModal 
          title="حذف الطالب"
          message="هل أنت متأكد من حذف هذا الطالب؟ سيؤدي هذا إلى حذف جميع التدريبات والزيارات والتقييمات المرتبطة به."
          onConfirm={() => {
            deleteStudent(deleteStudentId);
            setDeleteStudentId(null);
          }}
          onCancel={() => setDeleteStudentId(null)}
        />
      )}

      {deleteTrainingId && (
        <ConfirmModal 
          title="حذف التوجيه"
          message="هل أنت متأكد من حذف خطة التدريب هذه؟"
          onConfirm={() => {
            deleteTraining(deleteTrainingId);
            setDeleteTrainingId(null);
          }}
          onCancel={() => setDeleteTrainingId(null)}
        />
      )}
    </div>
  );
}
