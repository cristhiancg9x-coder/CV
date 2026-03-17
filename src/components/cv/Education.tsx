import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const educations = [
  {
    id: 1,
    degree: 'Profesional Técnico en Electricidad Industrial',
    institution: 'SENATI | Arequipa, Perú',
    details: [
      'Especialista en diseño, mantenimiento de sistemas industriales, automatización y control de motores.',
      'Capacidad de interpretación de planos y normativa eléctrica vigente.',
    ],
  },
  {
    id: 2,
    degree: 'Desarrollador Web Full Stack',
    institution: 'Formación Autodidacta',
    details: [
      'Especialización en React, Next.js, Astro, Python, Firebase y Supabase.',
      'Dominio de control de versiones con Git y metodologías de desarrollo ágil.',
    ],
  },
];

const Education = () => {
  return (
    <section id="educacion" className="mb-16 print:mb-8 pt-10 print:pt-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-8 print:mb-4">
          <GraduationCap className="h-6 w-6 text-electrion-600 print:text-black" />
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 print:text-xl">
            Formación Académica
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4">
          {educations.map((edu) => (
            <div key={edu.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm print:shadow-none print:border-none print:p-0 print:bg-transparent">
              <h4 className="text-lg font-semibold text-slate-900 print:text-base leading-tight">
                {edu.degree}
              </h4>
              <p className="text-electrion-600 font-medium mb-3 print:text-black print:text-sm print:mb-2 mt-1">
                {edu.institution}
              </p>
              
              <ul className="list-disc leading-relaxed text-slate-600 ml-4 space-y-1 print:text-xs print:space-y-0.5 mt-2">
                {edu.details.map((item, index) => (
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

export default Education;
