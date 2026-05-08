// WhatsAppButton.jsx

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {

  const whatsappLink =
    "https://wa.me/message/XTRJLU7IXTBHI1";

  return (
    
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
    >

      <FaWhatsapp />
    </a>
  );
}