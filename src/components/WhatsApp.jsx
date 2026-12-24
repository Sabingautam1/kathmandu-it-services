import { siWhatsapp } from "simple-icons";
import { company, whatsappUrl } from "../../shared/content.js";

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

// Floating "chat on WhatsApp" button shown on every page.
function WhatsAppButton() {
  if (!company.whatsapp) return null;
  return (
    <a
      href={whatsappUrl()}
      className="whatsapp-float"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon size={28} />
      <span className="whatsapp-tip">Chat with us</span>
    </a>
  );
}

export default WhatsAppButton;
