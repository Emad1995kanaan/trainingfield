import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { X, Download } from 'lucide-react';
import { utils, writeFile } from 'xlsx';

export default function ExportGradesModal({ onClose }: { onClose: () => void }) {
  const { students, evaluations, majors } = useData();
  const [majorId, setMajorId] = useState<string>(majors[0]?.id || '');
  const [course, setCourse] = useState<string>('تدريب ميداني 1');
  const [academicYear, setAcademicYear] = useState<string>('');

  useEffect(() => {
    const savedYear = localStorage.getItem('academicYear');
    if (savedYear) {
      setAcademicYear(savedYear);
    } else {
      const year = new Date().getFullYear();
      setAcademicYear(`${year}/${year + 1}`);
    }
  }, []);

  // get unique courses defined in students
  const uniqueCourses = Array.from(new Set(students.map(s => s.course || 'تدريب ميداني').filter(Boolean)));
  if (!uniqueCourses.includes('تدريب ميداني 1')) uniqueCourses.push('تدريب ميداني 1');
  if (!uniqueCourses.includes('تدريب ميداني 2')) uniqueCourses.push('تدريب ميداني 2');
  if (!uniqueCourses.includes('تدريب ميداني')) uniqueCourses.push('تدريب ميداني');

  const handleExport = () => {
    // Filter students by major and course
    const filteredStudents = students.filter(s => s.majorId === majorId && (s.course || 'تدريب ميداني') === course);
    
    if (filteredStudents.length === 0) {
      alert('لا يوجد طلاب مسجلون في هذا التخصص وهذا المساق.');
      return;
    }

    localStorage.setItem('academicYear', academicYear);
    const majorName = majors.find(m => m.id === majorId)?.name || '';

    const aoa: any[][] = [
      ['الكلية الذكية الجامعية للتعليم الحديث', '', '', '', '', '', 'SMART UNIVERSITY COLLEGE FOR MODERN EDUCATION'],
      [],
      ['', '', '', `الفصل الدراسي الثاني من العام الاكاديمي ${academicYear}`],
      ['', '', '', 'الشعبة: 1'],
      [],
      ['رقم المساق: ', '', '', `المساق: ${course}`, '', '', `نوع المساق: نظري`],
      ['', '', '', `التخصص: ${majorName}`, '', '', `المحاضر: شؤون الطلبة`],
      [],
      ['#', 'رقم الطالب/ة', 'الطالب/ة', 'تقييم المشرف الأكاديمي', 'تقييم شؤون الطلبة', 'تقييم المشرف الميداني', 'المجموع النهائي']
    ];

    filteredStudents.forEach((student, index) => {
      const studentEval = evaluations.find(e => e.studentId === student.id);
      aoa.push([
        index + 1,
        student.universityId,
        student.name,
        studentEval?.supervisorMark || '',
        studentEval?.affairsMark || '',
        studentEval?.companyMark || '',
        studentEval?.total || ''
      ]);
    });

    aoa.push([]);
    aoa.push([]);

    const todayDate = new Date().toLocaleDateString('en-GB');

    aoa.push([
      'توقيع المحاضر', '', 'توقيع الشؤون الأكاديمية', '', 'توقيع شؤون الطلبة', '', `تاريخ تسليم الكشف: ${todayDate}`
    ]);

    const ws = utils.aoa_to_sheet(aoa);
    ws['!dir'] = 'rtl';
    ws['!cols'] = [
      { wch: 5 },
      { wch: 15 },
      { wch: 30 },
      { wch: 25 },
      { wch: 20 },
      { wch: 25 },
      { wch: 15 }
    ];

    const range = utils.decode_range(ws['!ref'] || '');
    const borderStyle = {
      top: { style: "thin", color: { rgb: "000000" } },
      bottom: { style: "thin", color: { rgb: "000000" } },
      left: { style: "thin", color: { rgb: "000000" } },
      right: { style: "thin", color: { rgb: "000000" } }
    };

    for (let R = range.s.r; R <= range.e.r; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const cellAddress = {c: C, r: R};
        const cellRef = utils.encode_cell(cellAddress);
        let cell = ws[cellRef];
        
        if (!cell) {
          // Create empty cell if it doesn't exist but is within the table bounds so borders apply
          if (R >= 8 && R < 8 + filteredStudents.length + 1 && C <= 6) {
             cell = { t: 's', v: '' };
             ws[cellRef] = cell;
          } else {
             continue;
          }
        }
        
        cell.s = {
          font: { name: 'Arial', sz: 12 },
          alignment: { vertical: 'center', horizontal: 'center' }
        };

        // Table headers and content borders
        if (R >= 8 && R < 8 + filteredStudents.length + 1 && C <= 6) {
           cell.s.border = borderStyle;
           
           if (R === 8) {
             cell.s.font.bold = true;
           }
        }

        if (R === 0 && (C === 0 || C === 6)) {
          cell.s.font.bold = true;
          cell.s.font.sz = 14;
        }
      }
    }

    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'العلامات');
    writeFile(wb, `علامات - ${majorName} - ${course}.xlsx`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">تصدير تقرير العلامات</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">العام الأكاديمي (مثال: 2025/2026)</label>
            <input 
              type="text" 
              className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
              value={academicYear} 
              onChange={e => setAcademicYear(e.target.value)}
              placeholder="2025/2026"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">التخصص</label>
            <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={majorId} onChange={e => setMajorId(e.target.value)}>
              {majors.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
          
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">المساق التدريبي</label>
             <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={course} onChange={e => setCourse(e.target.value)}>
               {uniqueCourses.map(c => (
                 <option key={c} value={c}>{c}</option>
               ))}
             </select>
          </div>

          <div className="pt-2 flex gap-3">
            <button onClick={handleExport} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2">
              <Download className="w-4 h-4" /> تحميل التقرير
            </button>
            <button onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 rounded-lg transition-colors">إلغاء</button>
          </div>
        </div>
      </div>
    </div>
  );
}
