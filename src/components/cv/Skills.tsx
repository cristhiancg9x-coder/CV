import { Code2, Zap, Languages } from 'lucide-react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Electricidad',
    icon: <Zap className="h-5 w-5 text-electrion-500 print:text-black" />,
    skills: [
      'Lectura de planos',
      'Tableros de control',
      'Automatización industrial',
      'Mantenimiento preventivo',
      'AutoCAD Electrical',
    ],
  },
  {
    title: 'Software',
    icon: <Code2 className="h-5 w-5 text-electrion-500 print:text-black" />,
    skills: [
      'React',
      'Next.js',
      'Python',
      'Astro',
      'Firebase',
      'Supabase',
      'Git',
      'Programación CNC',
    ],
  },
  {
    title: 'Idiomas',
    icon: <Languages className="h-5 w-5 text-electrion-500 print:text-black" />,
    skills: [
      'Español (Nativo)',
      'Inglés Técnico (Lectura de manuales)',
    ],
  },
];

const Skills = () => {
  return (
    <section id="habilidades" className="mb-16 print:mb-8 pt-10 print:pt-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-8 print:mb-4">
          <Code2 className="h-6 w-6 text-electrion-600 print:text-black" />
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 print:text-xl">
            Habilidades Técnicas
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:grid-cols-3 print:gap-4">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-5 border border-slate-100 print:bg-transparent print:border-none print:p-0">
              <div className="flex items-center gap-2 mb-4 print:mb-2">
                {category.icon}
                <h4 className="font-semibold text-slate-900 print:text-base">
                  {category.title}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 print:gap-1.5">
                {category.skills.map((skill, sIndex) => (
                  <span
                    key={sIndex}
                    className="inline-flex items-center rounded-md bg-white px-2.5 py-1 text-sm font-medium text-slate-700 shadow-sm border border-slate-200 print:bg-transparent print:border-slate-300 print:shadow-none print:text-xs print:px-1 print:py-0 print:border-none print:after:content-[',_'] last:print:after:content-['']"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
