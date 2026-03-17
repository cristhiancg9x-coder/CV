import { FolderKanban, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 'electrion',
    title: 'Electrion Tools (SaaS B2B para Ingeniería)',
    description: 'Sistema operativo web que automatiza cálculos complejos eléctricos. Plataforma escalable con suite completa de utilitarios técnicos y gestión comercial en constante expansión.',
    features: [
      { name: 'VoltDrop', desc: 'Cálculo de caída de tensión basado en normativas (CNE/IEEE).' },
      { name: 'SolarLab', desc: 'Herramienta de dimensionamiento de sistemas fotovoltaicos.' },
      { name: 'ThorDesign', desc: 'Diseño integral de Sistemas de Puesta a Tierra.' },
      { name: 'BillMaster Pro', desc: 'Sistema de auditoría energética en tiempo real.' },
    ],
  },
  {
    id: 'voltio',
    title: 'Voltio Academy (LMS Especializado)',
    description: 'Plataforma de aprendizaje para el rubro eléctrico con automatización de exámenes, seguimiento de progreso y certificación dinámica. Construida para escalar la capacitación técnica.',
    tech: 'Astro, React, Python (FastAPI)',
  },
];

const Projects = () => {
  return (
    <section id="proyectos" className="mb-16 print:mb-8 pt-10 print:pt-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-8 print:mb-4">
          <FolderKanban className="h-6 w-6 text-electrion-600 print:text-black" />
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 print:text-xl">
            Proyectos Destacados
          </h3>
        </div>

        <div className="space-y-8 print:space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="group relative bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow print:shadow-none print:border-none print:p-0 print:bg-transparent">
              <h4 className="text-xl font-semibold text-slate-900 mb-3 print:text-lg print:mb-1">
                {project.title}
              </h4>
              <p className="text-slate-600 leading-relaxed mb-4 print:text-sm print:mb-2 print:leading-snug">
                {project.description}
              </p>
              
              {project.features && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 print:mt-2 print:grid-cols-2 print:gap-1.5">
                  {project.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-electrion-500 mt-1 flex-shrink-0 print:hidden" />
                      <div>
                        <span className="font-semibold text-slate-800 print:text-black print:text-xs">{feature.name}: </span>
                        <span className="text-slate-600 print:text-black print:text-xs">{feature.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {project.tech && (
                <div className="mt-4 flex items-center gap-2 print:mt-1.5">
                  <span className="text-sm font-medium text-slate-500 print:text-black print:text-xs print:font-semibold">Tecnologías:</span>
                  <span className="text-sm font-medium text-electrion-600 bg-electrion-50 px-2 py-1 rounded-md print:bg-transparent print:p-0 print:text-black print:text-xs">
                    {project.tech}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
