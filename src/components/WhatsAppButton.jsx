import { buildWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './icons';

/**
 * Anchor that opens WhatsApp (wa.me) in a new tab with a URL-encoded message.
 * Renders nothing if no WhatsApp number is configured, instead of a dead link.
 */
export default function WhatsAppButton({ message, children, className = 'btn-whatsapp', icon = true, ...rest }) {
  const href = buildWhatsAppUrl(message);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {icon && <WhatsAppIcon className="h-5 w-5" />}
      {children}
    </a>
  );
}
