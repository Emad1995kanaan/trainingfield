import { useData } from '../../contexts/DataContext';
import { X, Printer } from 'lucide-react';
import { useRef } from 'react';
import { format } from 'date-fns';

const globeIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
const mailIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;
const mapPinIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;
const phoneIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`;

const HeaderLogo = `
  <div class="header-logo">
    <img src="/logo.png" alt="شعار الكلية" style="max-height: 100px; margin: 0 auto 10px auto; display: block;" onerror="this.style.display='none'" />
    <h2 style="color: #07604B;">الكلية الذكية الجامعية للتعليم الحديث</h2>
    <h3 style="color: #07604B; margin-bottom: 20px;">Smart University College for Modern Education</h3>
  </div>
`;


export default function LetterModal({ trainingId, onClose }: { trainingId: string, onClose: () => void }) {
  const { trainings, students, companies, majors } = useData();
  const printRef = useRef<HTMLDivElement>(null);
  
  const training = trainings.find(t => t.id === trainingId);
  const student = students.find(s => s.id === training?.studentId);
  const company = companies.find(c => c.id === training?.companyId);
  const major = majors.find(m => m.id === student?.majorId);

  if (!training || !student || !company) return null;

  const today = format(new Date(), 'yyyy/MM/dd');

  const handlePrint = () => {
    const printContent = printRef.current?.innerHTML;
    if (!printContent) return;
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html dir="rtl" lang="ar">
          <head>
            <title>نماذج التدريب الميداني - ${student.name}</title>
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap');
              body { 
                font-family: 'Cairo', sans-serif; 
                line-height: 1.6; 
                color: #000; 
                margin: 0; 
                padding: 0;
                font-size: 14px;
              }
              .page {
                position: relative;
                width: 210mm;
                min-height: 297mm;
                padding: 15mm 20mm 25mm 20mm;
                margin: 0 auto 20px auto;
                box-sizing: border-box;
                background: white;
                page-break-after: always;
              }
              .page:last-child {
                page-break-after: auto;
                margin-bottom: 0;
              }
              .header-logo {
                text-align: center;
                margin-bottom: 20px;
                color: #07604B;
              }
              .header-logo h2 { margin: 0; font-size: 17px; font-weight: bold; }
              .header-logo h3 { margin: 0; font-size: 13px; font-weight: normal; }
              
              .text-center { text-align: center; }
              .font-bold { font-weight: bold; }
              .mb-2 { margin-bottom: 8px; }
              .mb-4 { margin-bottom: 16px; }
              .mb-6 { margin-bottom: 24px; }
              .mt-4 { margin-top: 16px; }
              .mt-6 { margin-top: 24px; }
              .mt-8 { margin-top: 32px; }
              
              table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 10px; }
              th, td { border: 1px solid #000; padding: 4px 6px; text-align: right; }
              .bg-gray { background-color: #f3f4f6; font-weight: bold; white-space: nowrap; }
              
              .flex-between { display: flex; justify-content: space-between; }
              
              ul { list-style-type: none; padding: 0; }
              ul li { margin-bottom: 15px; }
              
              .signature-section { margin-top: 30px; display: flex; justify-content: flex-start; gap: 150px; }
              .signature-box { text-align: center; }
              
              .dotted-line { display: inline-block; border-bottom: 1px dotted #000; width: 200px; }
              .dotted-line-long { display: inline-block; border-bottom: 1px dotted #000; width: 100%; margin-top: 10px; }
              
              .footer-contact {
                position: absolute;
                bottom: 15mm;
                left: 20mm;
                right: 20mm;
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 15px;
                color: #07604B;
                font-weight: 600;
                font-size: 11px;
              }
              .footer-contact span {
                display: flex;
                align-items: center;
                gap: 4px;
              }
              
              @media print {
                @page { margin: 0; size: A4; }
                body { margin: 0; background: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                .page { 
                   margin: 0; 
                   padding: 15mm 20mm 25mm 20mm; 
                   box-shadow: none; 
                   width: 210mm;
                   height: 297mm;
                   page-break-after: always;
                   page-break-inside: avoid;
                   break-after: page;
                   overflow: hidden;
                }
                .page:last-child {
                   page-break-after: auto;
                   break-after: auto;
                }
              }
            </style>
          </head>
          <body>
            ${printContent}
          </body>
        </html>
      `);
      printWindow.document.close();
      
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
      }, 500);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50">
          <h3 className="font-bold text-lg text-slate-800">نماذج التدريب الميداني</h3>
          <div className="flex items-center gap-2">
            <button onClick={handlePrint} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              <Printer className="w-4 h-4" /> طباعة
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="p-8 overflow-auto flex-1 bg-slate-200">
          <div ref={printRef} className="mx-auto" style={{ maxWidth: '210mm' }}>
            
            {/* Page 1 */}
            <div className="page" style={{ background: 'white', padding: '10mm 15mm', marginBottom: '20px', minHeight: '297mm', position: 'relative' }}>
              <div dangerouslySetInnerHTML={{ __html: HeaderLogo }} />
              
              <div className="mb-4">
                <strong>التاريخ:</strong> {today}
              </div>
              
              <div className="mb-6">
                <strong>السادة {company.name} المحترمين</strong><br/>
                تحية طيبة وبعد،
              </div>
              
              <h3 className="text-center font-bold mb-6" style={{ textDecoration: 'underline' }}>الموضوع: نموذج طلب تدريب ميداني إلى جهة التدريب</h3>
              
              <p className="mb-4" style={{ textAlign: 'justify' }}>
                إنطلاقاً من رؤية الكلية الذكية الجامعية للتعليم الحديث، الهادفة إلى تمكين طلبتها من الدمج الفعّال بين الجانب النظري والتطبيقي، وحرصاً على توفير بيئة تعليمية متكاملة تعتمد على التدريب العملي كجزء أساسي من متطلبات التخرج، ورفد سوق العمل بالكفاءات المهنية المتخصصة، وتعزيزاً لأواصر المشاركة وتبادل الخبرة بين الكلية وشركتكم/ مؤسستكم الموقرة، نفيد عنايتكم أن الكلية ترغب في حصول الطالب الموضح بياناته بهذا الخطاب على التدريب الميداني لديكم، خلال الفترة من {format(new Date(training.startDate), 'yyyy/MM/dd')} ليتسنى للطالب التدرب لديكم واكتساب المهارات المطلوبة التي تسهم في تهيئته للانخراط في بيئة العمل بعد تخرجه.
              </p>
              
              <div className="font-bold mb-2">بيانات الطالب المتدرب</div>
              <table>
                <tbody>
                  <tr>
                    <td className="bg-gray" style={{ width: '1%' }}>اسم الطالب:</td>
                    <td style={{ whiteSpace: 'nowrap', width: '49%' }}>{student.name}</td>
                    <td className="bg-gray" style={{ width: '1%' }}>الرقم الجامعي:</td>
                    <td style={{ whiteSpace: 'nowrap', width: '49%' }}>{student.universityId}</td>
                  </tr>
                  <tr>
                    <td className="bg-gray">التخصص:</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{major?.name || ''}</td>
                    <td className="bg-gray">رقم الهوية:</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{student.nationalId || ''}</td>
                  </tr>
                  <tr>
                    <td className="bg-gray">رقم الجوال:</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{student.mobile || ''}</td>
                    <td className="bg-gray">عدد الساعات التدريبية المطلوبة:</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{training.hours}</td>
                  </tr>
                </tbody>
              </table>
              
              <p className="mb-4" style={{ textAlign: 'justify' }}>
                نأمل من حضرتكم التكرم بالموافقة على قبول تدريب الطالب المشار إليه، مساهمة منكم في تنمية مهارات الخريجين والطلبة وتهيئتهم لسوق العمل الفلسطيني.
                <br/>كما نأمل من حضرتكم موافاتنا بالنموذج المرفق مع هذا الكتاب لتسهيل عملية التواصل معكم.
              </p>
              
              <p className="mb-6" style={{ textAlign: 'justify' }}>
                <strong>ملاحظة:</strong> نود إعلامكم أن جميع طلبة الكلية تشملهم بوليصة التأمين الخاصة بالكلية، وأن الكلية تتحمل المسؤولية إتجاه أي طالب من طلبتها تعرض لحادث أو إصابة أثناء تواجده في مقر المؤسسة/ الشركة التي يتدرب فيها وفي أوقات وساعات التدريب العملي المقرة لهم.
              </p>
              
              <p className="mb-8">
                بإمكانكم التواصل مع أ.عماد كنعان/ مسؤول التدريب الميداني في الكلية لطلب أي توضيح/ 0593777562.
              </p>
              
              <div className="text-center font-bold mb-8">
                شاكرين لكم اهتمامكم وتعاونكم
              </div>
              
              <div style={{ marginTop: '50px' }}>
                <strong>فادي السويطي</strong><br/>
                <strong>مدير شؤون الطلبة</strong>
              </div>
            </div>

            {/* Page 2 */}
            <div className="page" style={{ background: 'white', padding: '10mm 15mm', marginBottom: '20px', minHeight: '297mm', position: 'relative' }}>
              <div dangerouslySetInnerHTML={{ __html: HeaderLogo }} />
              
              <div className="mb-4">
                <strong>التاريخ:</strong> &nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp; / 202
              </div>
              
              <div className="mb-6">
                <strong>حضرة أ.عماد كنعان المحترم</strong><br/>
                منسق التدريب الميداني | في الكلية الذكية الجامعية للتعليم الحديث<br/>
                تحية طيبة وبعد،
              </div>
              
              <h3 className="text-center font-bold mb-6" style={{ textDecoration: 'underline' }}>الموضوع: رد جهة التدريب الميداني</h3>
              
              <p className="mb-4">
                بناءً على كتابكم المرسل، يسرنا إعلامكم بموافقتنا على تدريب الطالب\ة: <strong>{student.name}</strong>
              </p>
              
              <p className="mb-6" style={{ textAlign: 'justify' }}>
                وذلك على ما يتوفر لدينا من أجهزة وتقنيات ومعدات مستخدمة في بيئة العمل، مساهمةً منا في تنمية مهارات الطلبة وتهيئتهم لسوق العمل، حيث سيكون التدريب تحت إشراف الموظف المدرجة بياناته أدناه، والمسمى فيما بعد في سجلاتكم "المشرف الميداني"
              </p>
              
              <div className="font-bold mb-2">1- بيانات المشرف الميداني</div>
              <table>
                <tbody>
                  <tr>
                    <td className="bg-gray" style={{ width: '1%' }}>اسم المشرف:</td>
                    <td style={{ width: '49%' }}></td>
                    <td className="bg-gray" style={{ width: '1%' }}>المسمى الوظيفي:</td>
                    <td style={{ width: '49%' }}></td>
                  </tr>
                  <tr>
                    <td className="bg-gray">البريد الإلكتروني:</td>
                    <td></td>
                    <td className="bg-gray">رقم الجوال:</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
              
              <div className="font-bold mb-2 mt-4">2- بيانات الشركة / المؤسسة</div>
              <table>
                <tbody>
                  <tr>
                    <td className="bg-gray" style={{ width: '1%' }}>اسم الشركة/ المؤسسة:</td>
                    <td colSpan={3} style={{ whiteSpace: 'nowrap' }}>{company.name}</td>
                  </tr>
                  <tr>
                    <td className="bg-gray">مدير الشركة/ المؤسسة:</td>
                    <td colSpan={3}></td>
                  </tr>
                  <tr>
                    <td className="bg-gray" style={{ width: '1%' }}>رقم جوال للتواصل:</td>
                    <td style={{ width: '49%' }}></td>
                    <td className="bg-gray" style={{ width: '1%' }}>البريد الإلكتروني:</td>
                    <td style={{ width: '49%' }}></td>
                  </tr>
                </tbody>
              </table>
              
              <div className="font-bold mb-4 mt-6">3- ما هي أهم الخدمات التي تقدمها شركتكم/ مؤسستكم الموقرة؟</div>
              <ul>
                <li>• <span className="dotted-line-long"></span></li>
                <li>• <span className="dotted-line-long"></span></li>
                <li>• <span className="dotted-line-long"></span></li>
              </ul>
              
              <div className="text-center font-bold mt-8 mb-8">
                شاكرين ومقدرين ثقتكم بنا وحسن تعاونكم
              </div>
              
              <div className="signature-section">
                <div className="signature-box" style={{ width: '200px' }}>
                  <strong>التوقيع والختم الرسمي</strong><br/><br/>
                  <strong>رئيس الشركة/ المؤسسة</strong>
                </div>
              </div>
              
              <hr style={{ borderTop: '2px solid #000', margin: '40px 0 20px 0' }} />
              
              <div className="font-bold mb-2" style={{ textDecoration: 'underline' }}>خاص بالكلية:</div>
              <p>
                حضرة أ. مسجل الكلية المحترم، نفيد حضرتكم بموافقة جهة التدريب على تدريب الطالب الوارد اسمه أعلاه، للمتابعة والتواصل مع المشرف الميداني لبدء عملية التدريب.
              </p>
              
              <div className="flex-between mt-8">
                <div>مع الاحترام</div>
                <div style={{ paddingLeft: '50px' }}>أ.عماد كنعان</div>
              </div>
            </div>

            {/* Page 3 */}
            <div className="page" style={{ background: 'white', padding: '10mm 15mm', marginBottom: '20px', minHeight: '297mm', position: 'relative' }}>
              <div dangerouslySetInnerHTML={{ __html: HeaderLogo }} />
              
              <div className="mb-6">
                <strong>التاريخ:</strong> &nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp; / 202
              </div>
              
              <div className="mb-6">
                حضرة أ.<span className="dotted-line" style={{ width: '250px' }}></span> المحترم<br/><br/>
                المشرف الأكاديمي على التدريب الميداني
              </div>
              
              <p className="mb-6 text-center font-bold">
                تحية طيبة وبعد،
              </p>
              
              <div className="mb-4">
                اسم الطالب \ة: <strong>{student.name}</strong>
              </div>
              
              <h3 className="text-center font-bold mb-6" style={{ textDecoration: 'underline' }}>برنامج الدوام في التدريب الميداني في شركة/ مؤسسة {company.name}</h3>
              
              <table>
                <thead className="bg-gray">
                  <tr>
                    <th style={{ width: '33%' }}>اليوم</th>
                    <th style={{ width: '33%' }}>من الساعة</th>
                    <th style={{ width: '34%' }}>إلى الساعة</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="text-center">السبت</td><td></td><td></td></tr>
                  <tr><td className="text-center">الأحد</td><td></td><td></td></tr>
                  <tr><td className="text-center">الاثنين</td><td></td><td></td></tr>
                  <tr><td className="text-center">الثلاثاء</td><td></td><td></td></tr>
                  <tr><td className="text-center">الأربعاء</td><td></td><td></td></tr>
                  <tr><td className="text-center">الخميس</td><td></td><td></td></tr>
                  <tr><td className="text-center">الجمعة</td><td></td><td></td></tr>
                </tbody>
              </table>
              
              <div className="text-center mt-8 font-bold">
                مع الاحترام
              </div>
              
              <div className="mt-8 mb-8" style={{ width: '200px' }}>
                <strong>توقيع الطالب</strong>
              </div>
              
              <span className="dotted-line-long mt-8"></span>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
