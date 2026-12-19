'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

// Aviso temporal de cierre. Se oculta solo al llegar a FIN (hora de Madrid).
const FIN = new Date('2026-12-28T00:00:00+01:00').getTime();

const TEXTO = {
  es: 'Del 20 al 27 de diciembre no hacemos recogidas ni entregas. Puedes dejar tu pedido por WhatsApp y te lo recogemos a partir del 28.',
  en: 'No pick-ups or deliveries from 20 to 27 December. Send us your order on WhatsApp and we will collect it from the 28th.',
};

export default function AvisoCierre() {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(Date.now() < FIN);
  }, []);

  if (!visible) return null;

  return (
    <div role="status" className="bg-primary px-4 py-2 text-center text-sm font-medium leading-snug text-primary-foreground">
      {language === 'en' ? TEXTO.en : TEXTO.es}
    </div>
  );
}
