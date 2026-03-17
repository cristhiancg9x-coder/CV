
const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 print:hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Cristhian Cuevas Gamarra. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/cristhiancg9x-coder" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-electrion-600 transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com/in/cristhian-cuevas-gamarra-ab90161b9" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-electrion-600 transition-colors">
            LinkedIn
          </a>
          <a href="https://electrion-tools.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-electrion-600 transition-colors">
            Portafolio
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
