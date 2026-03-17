import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-electrion-100 selection:text-electrion-900">
      <Header />
      <main className="flex-1 w-full mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 print:p-0 print:max-w-none print:m-0">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
