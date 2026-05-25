import { Star, ShieldCheck, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustBar = () => {
  const stats = [
    { icon: <Star size={20} className="text-yellow-500 fill-yellow-500" />, label: 'Rating 4.8 no Google', detail: '63 Avaliações Reais' },
    { icon: <ShieldCheck size={20} />, label: '100% Seguro', detail: 'Higiene Hospitalar' },
    { icon: <Award size={20} />, label: 'Especialistas', detail: 'Artistas Premiados' },
    { icon: <Clock size={20} />, label: 'Atendimento', detail: 'Horários Flexíveis' },
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 rounded-xl bg-white/5 text-zinc-300">
                {stat.icon}
              </div>
              <div>
                <div className="font-semibold text-sm">{stat.label}</div>
                <div className="text-zinc-500 text-xs mt-1">{stat.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
