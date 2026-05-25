import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    'https://placehold.jp/24/000000/ffffff/600x800.png?text=Tattoo+Work+1',
    'https://placehold.jp/24/000000/ffffff/600x600.png?text=Piercing+Work+1',
    'https://placehold.jp/24/000000/ffffff/800x600.png?text=Studio+Detail',
    'https://placehold.jp/24/000000/ffffff/600x800.png?text=Tattoo+Work+2',
    'https://placehold.jp/24/000000/ffffff/600x600.png?text=Minimalist+Design',
    'https://placehold.jp/24/000000/ffffff/600x800.png?text=Artistic+Expression',
  ];

  return (
    <section id="galeria" className="py-32 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">PORTFÓLIO <span className="text-zinc-500 italic">CURADO</span></h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Uma amostra da versatilidade e rigor estético do Zeppelin Ink.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl bg-surface group cursor-pointer"
            >
              <img 
                src={img} 
                alt={`Trabalho ${index + 1}`}
                className="w-full grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-4 py-2 border border-white text-xs font-bold tracking-widest uppercase">Ver Detalhes</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
