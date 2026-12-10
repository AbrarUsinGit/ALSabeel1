import { GENERAL_MESSAGE, buildWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './icons';

export default function WhatsAppFloat() {
  const href = buildWhatsAppUrl(GENERAL_MESSAGE);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AL SABEEL on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition duration-300 hover:scale-110 hover:bg-[#1ebe5b]"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" />
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
