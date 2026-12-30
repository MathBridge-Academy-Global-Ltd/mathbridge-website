import { siteConfig } from "@/lib/siteConfig";

const linkClass =
  "font-semibold text-primaryBlue underline decoration-primaryBlue/30 underline-offset-4 transition-colors hover:decoration-primaryBlue";

export function PhoneLink() {
  return (
    <a href={`tel:${siteConfig.phone}`} className={`${linkClass} whitespace-nowrap`}>
      {siteConfig.displayPhone}
    </a>
  );
}

export function EmailLink() {
  return (
    <a href={`mailto:${siteConfig.email}`} className={`${linkClass} break-words`}>
      {siteConfig.email}
    </a>
  );
}
