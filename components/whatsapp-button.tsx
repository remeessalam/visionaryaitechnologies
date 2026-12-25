import { company } from "@/lib/content";
import { WhatsAppIcon } from "./social";

export function WhatsAppButton() {
  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid size-13 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(13_31_69/0.45)] transition-transform duration-300 hover:scale-110"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
