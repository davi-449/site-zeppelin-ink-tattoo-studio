import { Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="text-2xl font-bold tracking-tighter mb-6">
              ZEPPELIN<span className="text-zinc-400">INK</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Elevando a arte da tatuagem e piercing em Ribeirão Pires. Excelência, segurança e design exclusivo.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Localização</h4>
            <div className="space-y-4 text-sm text-zinc-400">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>Av. Fortuna, 101 - sala 2 - Centro<br />Ribeirão Pires - SP, 09400-320</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} />
                <span>(11) 94222-0015</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Siga-nos</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/5511942220015" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Zeppelin Ink Tattoo Studio. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
