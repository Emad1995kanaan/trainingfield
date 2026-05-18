import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div dir="rtl" className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-800">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC]">
        <Header />
        <div className="p-8 flex-1 flex flex-col gap-6 overflow-hidden overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
