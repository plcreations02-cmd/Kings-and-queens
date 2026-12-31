import { Phone } from "lucide-react";
import { OFFICIAL_CONTACTS } from "../data/community-data";

interface OfficialContactListProps {
  variant: "light" | "dark";
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5.02-1.32A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-2.98.78.8-2.9-.2-.31a8.2 8.2 0 1 1 6.85 3.75Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.63.8-.78.97-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.1-.5.12-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.24-.86.84-.86 2.04s.88 2.37 1 2.53c.12.17 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.07-.11-.23-.17-.47-.29Z" />
    </svg>
  );
}

export function OfficialContactList({ variant }: OfficialContactListProps) {
  const isDark = variant === "dark";

  const rowClassName = isDark
    ? "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-800/50 bg-teal-950/35 px-3 py-2"
    : "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 px-3.5 py-2.5";

  const numberClassName = isDark
    ? "whitespace-nowrap text-xs font-semibold tabular-nums text-slate-100"
    : "whitespace-nowrap text-xs font-semibold tabular-nums text-slate-800";

  const whatsappClassName = isDark
    ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
    : "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

  const callClassName = isDark
    ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-teal-600/50 bg-teal-900/70 px-2.5 py-1.5 text-[11px] font-semibold text-teal-100 transition-colors hover:bg-teal-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
    : "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-teal-700 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

  return (
    <div className="space-y-2">
      {OFFICIAL_CONTACTS.map((contact) => (
        <div key={contact.telHref} className={rowClassName}>
          <span className={numberClassName}>{contact.display}</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${contact.display}`}
              className={whatsappClassName}
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <a
              href={contact.telHref}
              aria-label={`Call ${contact.display}`}
              className={callClassName}
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
