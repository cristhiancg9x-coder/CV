import { Mail, MapPin, Phone, Linkedin, Github, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="inicio" className="mb-16 print:mb-8 pt-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 print:flex-row print:items-start print:gap-8"
      >
        {/* Photo Area */}
        <div className="flex-shrink-0">
          <div className="h-40 w-40 md:h-48 md:w-48 overflow-hidden rounded-full border-4 border-slate-100 shadow-sm print:h-32 print:w-32 print:border-none bg-slate-200 flex items-center justify-center text-slate-400">
            <img src="/fot-de-perfil-cv.JPG" alt="Cristhian Cuevas Gamarra" className="h-full w-full object-cover" />
          </div>
        </div>

        {/* Info Area */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left print:text-left flex-1">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 print:text-3xl print:leading-tight">
            Cristhian Cuevas Gamarra
          </h1>
          <h2 className="mt-2 text-xl md:text-2xl font-medium text-electrion-600 print:text-lg print:mt-1">
            Electricista Industrial | Desarrollador Web Full Stack
          </h2>
          
          <p className="mt-4 text-slate-600 max-w-2xl leading-relaxed print:text-sm print:mt-3 print:max-w-none">
            Electricista Industrial con sólida base técnica en automatización y mantenimiento. Desarrollador Full Stack 
            enfocado en la creación de herramientas SaaS que optimizan procesos de ingeniería. Experto en transformar 
            normativas técnicas (CNE/IEEE) en algoritmos de software para maximizar la productividad en proyectos eléctricos y fotovoltaicos.
          </p>

          {/* Contact Details Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full print:grid-cols-2 print:gap-2 print:mt-4 print:text-xs text-slate-600">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <MapPin className="h-4 w-4 text-electrion-600" />
              <span>Arequipa, Perú</span>
            </div>
            
            <a href="tel:51951413458" className="flex items-center justify-center md:justify-start gap-2 hover:text-electrion-600 transition-colors">
              <Phone className="h-4 w-4 text-electrion-600" />
              <span>951413458</span>
            </a>
            
            <a href="mailto:cristhiancg9x@gmail.com" className="flex items-center justify-center md:justify-start gap-2 hover:text-electrion-600 transition-colors">
              <Mail className="h-4 w-4 text-electrion-600" />
              <span>cristhiancg9x@gmail.com</span>
            </a>
            
            <a href="https://linkedin.com/in/cristhian-cuevas-gamarra-ab90161b9" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 hover:text-electrion-600 transition-colors">
              <Linkedin className="h-4 w-4 text-electrion-600" />
              <span className="truncate">linkedin.com/in/cristhian-cuevas...</span>
            </a>
            
            <a href="https://github.com/cristhiancg9x-coder" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 hover:text-electrion-600 transition-colors">
              <Github className="h-4 w-4 text-electrion-600" />
              <span>github.com/cristhiancg9x-coder</span>
            </a>

            <a href="https://electrion-tools.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 hover:text-electrion-600 transition-colors">
              <Globe className="h-4 w-4 text-electrion-600" />
              <span>electrion-tools.vercel.app</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
