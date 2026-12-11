'use client';

import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { useStore } from '@/context/StoreContext';

export function FloatingConcierge() {
  const { toastMessage } = useStore();
  const waUrl = buildWhatsAppUrl(
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I would like assistance choosing a decorative piece.'
  );

  return (
    <>
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-20 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-[#37475A] bg-[#131921] px-5 py-2.5 text-xs font-medium text-white shadow-xl md:bottom-8"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire via WhatsApp with Abdullah"
        className="fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#FF8F00] bg-[#131921] text-[#FEBD69] shadow-lg transition hover:bg-[#232F3E] md:bottom-6 md:right-6 md:h-auto md:w-auto md:gap-2 md:px-4 md:py-2.5"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden text-xs font-bold md:inline">WhatsApp Abdullah</span>
      </a>
    </>
  );
}
