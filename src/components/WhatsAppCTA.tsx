import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppCTA = () => {
  return (
    <motion.a
      href="https://wa.me/5511942220015"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] p-4 rounded-full shadow-lg flex items-center justify-center text-white"
    >
      <MessageCircle size={28} />
    </motion.a>
  );
};

export default WhatsAppCTA;
