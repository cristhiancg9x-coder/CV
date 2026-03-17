import { FileText, Download } from 'lucide-react';

const Header = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-electrion-600" />
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Cristhian CG
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#perfil" className="text-sm font-medium text-slate-600 hover:text-electrion-600 transition-colors">Perfil</a>
          <a href="#experiencia" className="text-sm font-medium text-slate-600 hover:text-electrion-600 transition-colors">Experiencia</a>
          <a href="#proyectos" className="text-sm font-medium text-slate-600 hover:text-electrion-600 transition-colors">Proyectos</a>
          <a href="#habilidades" className="text-sm font-medium text-slate-600 hover:text-electrion-600 transition-colors">Habilidades</a>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Descargar CV</span>
            <span className="sm:hidden">CV</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
