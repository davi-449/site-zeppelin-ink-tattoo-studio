import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Tatuagem Autoral',
      description: 'Criações exclusivas que contam sua história com traços precisos e pigmentos de alta qualidade.',
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2560'
    },
    {
      title: 'Body Piercing',
      description: 'Aplicação segura com joias de titânio e aço cirúrgico. Técnica asséptica impecável.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2560'
    },
    {
      title: 'Cobertura (Cover-up)',
      description: 'Especialistas em dar vida nova a tatuagens antigas através de técnicas avançadas de cobertura.',
      image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2560'
    }
  ];

  return (
    <section id="servicos" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">EXCELÊNCIA EM <span className="text-zinc-500 underline decoration-1 underline-offset-8">DETALHES</span></h2>
            <p className="text-zinc-400 leading-relaxed">
              Nossa abordagem combina técnica tradicional com inovação estética, garantindo resultados excepcionais em cada procedimento.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative h-[450px] overflow-hidden rounded-2xl bg-surface"
            >
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-background via-transparent to-transparent">
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-zinc-400 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
