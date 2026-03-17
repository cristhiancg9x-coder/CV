import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    role: 'Proyectista Eléctrico',
    company: 'Electrion',
    period: 'Setiembre 2025 – Presente',
    description: [
      'Liderazgo en diseño y ejecución de proyectos eléctricos industriales y residenciales.',
      'Desarrollo de la plataforma Electrion Tools, reduciendo en un 60% el tiempo de cálculo técnico.',
    ],
  },
  {
    id: 2,
    role: 'Técnico Electricista',
    company: 'Wensthay S.A.C.',
    period: 'Anterior', // Se asume previo basado en el CV
    description: [
      'Rediseño integral del sistema de distribución eléctrica para planta industrial de 2000 m².',
      'Diseño y automatización de sistemas de control para horno de curado de poliuretano (12 m³) y prensa hidráulica para caucho.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experiencia" className="mb-16 print:mb-8 pt-10 print:pt-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-8 print:mb-4">
          <Briefcase className="h-6 w-6 text-electrion-600 print:text-black" />
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 print:text-xl">
            Experiencia Laboral
          </h3>
        </div>

        <div className="space-y-8 print:space-y-4">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-6 border-l-2 border-slate-200 print:border-slate-300">
              <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-electrion-100 border-2 border-electrion-500 print:border-black print:bg-white" />
              
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2 print:mb-1">
                <h4 className="text-lg font-semibold text-slate-900 print:text-base">
                  {exp.role} <span className="text-electrion-600 font-medium print:text-black">@ {exp.company}</span>
                </h4>
                <span className="text-sm font-medium text-slate-500 print:text-black print:text-xs">
                  {exp.period}
                </span>
              </div>
              
              <ul className="list-disc leading-relaxed text-slate-600 ml-4 space-y-1 print:text-sm print:space-y-0.5 print:text-opacity-90">
                {exp.description.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
