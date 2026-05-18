import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, addDoc, updateDoc, doc, setDoc, deleteDoc } from 'firebase/firestore';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  
  if (operationType !== OperationType.LIST) {
    console.error(`خطأ في العملية (${operationType}): ${errInfo.error}`);
  }
}

// Types
export interface Major { id: string; name: string; }
export interface Company { id: string; name: string; category: string; suitableMajors: string[]; supervisor: string; phone: string; email: string; address: string; notes: string; }
export interface Student { id: string; name: string; universityId: string; nationalId: string; majorId: string; mobile: string; requiredHours: number; status: 'لم يبدأ' | 'جاري' | 'منتهي'; course?: string; }
export interface Training { id: string; studentId: string; companyId: string; startDate: string; hours: number; isStudentChoice: boolean; notes: string; status?: 'جاري' | 'مكتمل'; completedHours?: number; }
export interface Visit { id: string; date: string; companyId: string; performance: string; commitment: string; notes: string; attachmentUrl?: string; studentId: string; }
export interface Evaluation { id: string; studentId: string; affairsMark: number; supervisorMark: number; companyMark: number; total: number; }

interface DataContextType {
  majors: Major[]; addMajor: (m: Omit<Major, 'id'>) => Promise<string>; updateMajor: (id: string, m: Partial<Major>) => Promise<void>; deleteMajor: (id: string) => Promise<void>;
  companies: Company[]; addCompany: (c: Omit<Company, 'id'>) => Promise<void>; updateCompany: (id: string, c: Partial<Company>) => Promise<void>; deleteCompany: (id: string) => Promise<void>;
  students: Student[]; addStudent: (s: Omit<Student, 'id'>) => Promise<void>; updateStudent: (id: string, s: Partial<Student>) => Promise<void>; deleteStudent: (id: string) => Promise<void>; updateStudentStatus: (id: string, st: Student['status']) => Promise<void>;
  trainings: Training[]; addTraining: (t: Omit<Training, 'id'>) => Promise<void>; updateTraining: (id: string, updates: Partial<Training>) => Promise<void>; deleteTraining: (id: string) => Promise<void>;
  visits: Visit[]; addVisit: (v: Omit<Visit, 'id'>) => Promise<void>; updateVisit: (id: string, v: Partial<Visit>) => Promise<void>; deleteVisit: (id: string) => Promise<void>;
  evaluations: Evaluation[]; addEvaluation: (e: Omit<Evaluation, 'id'>) => Promise<void>; updateEvaluation: (id: string, e: Partial<Evaluation>) => Promise<void>;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [majors, setMajors] = useState<Major[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);

  useEffect(() => {
    if (!db) return;

    const unsubs = [
      onSnapshot(collection(db, 'majors'), (snapshot) => {
        setMajors(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Major)));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'majors')),
      
      onSnapshot(collection(db, 'companies'), (snapshot) => {
        setCompanies(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Company)));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'companies')),
      
      onSnapshot(collection(db, 'students'), (snapshot) => {
        setStudents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student)));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'students')),
      
      onSnapshot(collection(db, 'trainings'), (snapshot) => {
        setTrainings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Training)));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'trainings')),
      
      onSnapshot(collection(db, 'visits'), (snapshot) => {
        setVisits(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Visit)));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'visits')),
      
      onSnapshot(collection(db, 'evaluations'), (snapshot) => {
        setEvaluations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Evaluation)));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'evaluations')),
    ];

    return () => unsubs.forEach(unsub => unsub());
  }, []);

  const addMajor = async (m: Omit<Major, 'id'>): Promise<string> => {
    const newId = crypto.randomUUID();
    if (!db) { setMajors(prev => [...prev, { ...m, id: newId }]); return newId; }
    try { 
      await setDoc(doc(db, 'majors', newId), m); 
      return newId;
    } catch (e) { 
      handleFirestoreError(e, OperationType.CREATE, 'majors'); 
      throw e;
    }
  };
  const updateMajor = async (id: string, m: Partial<Major>) => {
    if (!db) { setMajors(prev => prev.map(old => old.id === id ? { ...old, ...m } : old)); return; }
    try { await updateDoc(doc(db, 'majors', id), m); } catch (e) { handleFirestoreError(e, OperationType.UPDATE, `majors/${id}`); }
  };
  const deleteMajor = async (id: string) => {
    if (!db) { setMajors(prev => prev.filter(m => m.id !== id)); return; }
    try { await deleteDoc(doc(db, 'majors', id)); } catch (e) { handleFirestoreError(e, OperationType.DELETE, `majors/${id}`); }
  };
  
  const addCompany = async (c: Omit<Company, 'id'>) => {
    if (!db) { setCompanies(prev => [...prev, { ...c, id: crypto.randomUUID() }]); return; }
    try { await addDoc(collection(db, 'companies'), c); } catch (e) { handleFirestoreError(e, OperationType.CREATE, 'companies'); }
  };
  const updateCompany = async (id: string, c: Partial<Company>) => {
    if (!db) { setCompanies(prev => prev.map(old => old.id === id ? { ...old, ...c } : old)); return; }
    try { await updateDoc(doc(db, 'companies', id), c); } catch (e) { handleFirestoreError(e, OperationType.UPDATE, `companies/${id}`); }
  };
  const deleteCompany = async (id: string) => {
    if (!db) { setCompanies(prev => prev.filter(c => c.id !== id)); return; }
    try { await deleteDoc(doc(db, 'companies', id)); } catch (e) { handleFirestoreError(e, OperationType.DELETE, `companies/${id}`); }
  };
  
  const addStudent = async (s: Omit<Student, 'id'>) => {
    if (!db) { setStudents(prev => [...prev, { ...s, id: crypto.randomUUID() }]); return; }
    try { 
      await setDoc(doc(db, 'students', s.universityId || crypto.randomUUID()), s); 
    } catch (e) { 
      handleFirestoreError(e, OperationType.CREATE, 'students');
      throw e;
    }
  };
  const updateStudent = async (id: string, s: Partial<Student>) => {
    if (!db) { setStudents(prev => prev.map(old => old.id === id ? { ...old, ...s } : old)); return; }
    try { await updateDoc(doc(db, 'students', id), s); } catch (e) { handleFirestoreError(e, OperationType.UPDATE, `students/${id}`); }
  };
  const deleteStudent = async (id: string) => {
    if (!db) { setStudents(prev => prev.filter(s => s.id !== id)); return; }
    try { await deleteDoc(doc(db, 'students', id)); } catch (e) { handleFirestoreError(e, OperationType.DELETE, `students/${id}`); }
  };
  
  const updateStudentStatus = async (id: string, st: Student['status']) => {
    if (!db) { setStudents(prev => prev.map(s => s.id === id ? { ...s, status: st } : s)); return; }
    try { await updateDoc(doc(db, 'students', id), { status: st }); } catch (e) { handleFirestoreError(e, OperationType.UPDATE, `students/${id}`); }
  };
  
  const addTraining = async (t: Omit<Training, 'id'>) => {
    if (!db) { setTrainings(prev => [...prev, { ...t, id: crypto.randomUUID() }]); return; }
    try { 
      await addDoc(collection(db, 'trainings'), t); 
      await updateDoc(doc(db, 'students', t.studentId), { status: 'جاري' });
    } catch (e) { handleFirestoreError(e, OperationType.CREATE, 'trainings'); }
  };
  const updateTraining = async (id: string, updates: Partial<Training>) => {
    if (!db) { setTrainings(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t)); return; }
    try { await updateDoc(doc(db, 'trainings', id), updates); } catch (e) { handleFirestoreError(e, OperationType.UPDATE, `trainings/${id}`); }
  };
  const deleteTraining = async (id: string) => {
    if (!db) { setTrainings(prev => prev.filter(t => t.id !== id)); return; }
    try { await deleteDoc(doc(db, 'trainings', id)); } catch (e) { handleFirestoreError(e, OperationType.DELETE, `trainings/${id}`); }
  };
  
  const addVisit = async (v: Omit<Visit, 'id'>) => {
    if (!db) { setVisits(prev => [...prev, { ...v, id: crypto.randomUUID() }]); return; }
    try { await addDoc(collection(db, 'visits'), v); } catch (e) { handleFirestoreError(e, OperationType.CREATE, 'visits'); }
  };
  const updateVisit = async (id: string, v: Partial<Visit>) => {
    if (!db) { setVisits(prev => prev.map(old => old.id === id ? { ...old, ...v } : old)); return; }
    try { await updateDoc(doc(db, 'visits', id), v); } catch (e) { handleFirestoreError(e, OperationType.UPDATE, `visits/${id}`); }
  };
  const deleteVisit = async (id: string) => {
    if (!db) { setVisits(prev => prev.filter(v => v.id !== id)); return; }
    try { await deleteDoc(doc(db, 'visits', id)); } catch (e) { handleFirestoreError(e, OperationType.DELETE, `visits/${id}`); }
  };
  
  const addEvaluation = async (e: Omit<Evaluation, 'id'>) => {
    if (!db) { setEvaluations(prev => [...prev, { ...e, id: crypto.randomUUID() }]); return; }
    try { await addDoc(collection(db, 'evaluations'), e); } catch (err) { handleFirestoreError(err, OperationType.CREATE, 'evaluations'); }
  };
  const updateEvaluation = async (id: string, e: Partial<Evaluation>) => {
    if (!db) { setEvaluations(prev => prev.map(old => old.id === id ? { ...old, ...e } : old)); return; }
    try { await updateDoc(doc(db, 'evaluations', id), e); } catch (err) { handleFirestoreError(err, OperationType.UPDATE, `evaluations/${id}`); }
  };

  return (
    <DataContext.Provider value={{
      majors, addMajor, updateMajor, deleteMajor,
      companies, addCompany, updateCompany, deleteCompany,
      students, addStudent, updateStudent, deleteStudent, updateStudentStatus,
      trainings, addTraining, updateTraining, deleteTraining,
      visits, addVisit, updateVisit, deleteVisit,
      evaluations, addEvaluation, updateEvaluation
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
