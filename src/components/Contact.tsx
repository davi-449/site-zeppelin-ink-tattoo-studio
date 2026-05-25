import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contato" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">VISITE NOSSO <span className="text-gradient">STUDIO</span></h2>
            <p className="text-zinc-400 mb-12 text-lg">
              Estamos localizados no coração de Ribeirão Pires, prontos para transformar sua visão em arte.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 rounded-lg text-zinc-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Endereço</h4>
                  <p className="text-zinc-400 text-sm">Av. Fortuna, 101 - sala 2 - Centro, Ribeirão Pires - SP</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 rounded-lg text-zinc-300">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Horários</h4>
                  <p className="text-zinc-400 text-sm">Terça a Sábado: 10h às 19h</p>
                  <p className="text-zinc-400 text-sm">Segunda: Com agendamento prévio</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 rounded-lg text-zinc-300">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">WhatsApp</h4>
                  <p className="text-zinc-400 text-sm">(11) 94222-0015</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-2xl overflow-hidden grayscale contrast-125 border border-white/10"
          >
            {/* Embedded Google Maps Placeholder */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.648074668417!2d-46.41476822466547!3d-23.71062007869688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce15003c27f33d%3A0x8673322d99d19a4e!2sAv.%20Fortuna%2C%20101%20-%20Centro%2C%20Ribeir%C3%A3o%20Pires%20-%20SP%2C%2009400-320!5e0!3m2!1spt-BR!2sbr!4v1716760000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
