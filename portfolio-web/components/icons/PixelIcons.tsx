import type { AppId } from "@/lib/data/apps";

export type IconName = AppId | "project-folder" | "rafly-os";

type AppIconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

export function RaflyOsLogo({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#0B302F" stroke="#A8DDE0" strokeWidth="2" />
      <rect x="5" y="5" width="22" height="6" rx="2" fill="#102B82" />
      <circle cx="8.5" cy="8" r="1.2" fill="#E5B83F" />
      <circle cx="12.5" cy="8" r="1.2" fill="#35C98A" />
      <path d="M8 16L13 20.5L8 25" stroke="#E5B83F" strokeWidth="2.4" strokeLinecap="square" />
      <path d="M15.5 24.5H24" stroke="#A8DDE0" strokeWidth="2.4" strokeLinecap="square" />
      <rect x="17" y="15" width="6" height="5" rx="1" fill="#35C98A" />
    </svg>
  );
}

export function AppIcon({ name, size = 36, className = "" }: AppIconProps) {
  switch (name) {
    case "rafly-os":
    case "about-os":
      return <RaflyOsLogo size={size} className={className} />;

    case "about":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="30" height="28" rx="4" fill="#073B3A" stroke="#A8DDE0" strokeWidth="2" />
          <rect x="3" y="4" width="30" height="7" rx="3" fill="#102B82" />
          <circle cx="13" cy="19" r="4" fill="#E5B83F" />
          <path d="M7.5 28C8.3 24.8 10.4 23.5 13 23.5C15.6 23.5 17.7 24.8 18.5 28" stroke="#EAF4F1" strokeWidth="2" strokeLinecap="round" />
          <path d="M21.5 16.5H28.5M21.5 21H28.5M21.5 25.5H26" stroke="#A8DDE0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "projects":
    case "project-folder":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <path
            d="M3 9C3 7.34315 4.34315 6 6 6H14L17 9.5H30C31.6569 9.5 33 10.8431 33 12.5V27C33 28.6569 31.6569 30 30 30H6C4.34315 30 3 28.6569 3 27V9Z"
            fill="#102B82"
            stroke="#A8DDE0"
            strokeWidth="2"
          />
          <rect x="5" y="13" width="26" height="15" rx="2" fill="#0B302F" stroke="#E5B83F" strokeWidth="1.75" />
          <path d="M13 18L10 20.5L13 23M23 18L26 20.5L23 23M19.5 17L16.5 24" stroke="#EAF4F1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "experience":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <rect x="5" y="3" width="26" height="30" rx="3" fill="#0B302F" stroke="#A8DDE0" strokeWidth="2" />
          <rect x="5" y="3" width="26" height="7" rx="2" fill="#102B82" />
          <circle cx="11.5" cy="15.5" r="2.2" fill="#35C98A" />
          <circle cx="11.5" cy="22" r="2.2" fill="#E5B83F" />
          <circle cx="11.5" cy="28" r="2.2" fill="#A8DDE0" />
          <path d="M11.5 17.7V19.8M11.5 24.2V25.8" stroke="#A8DDE0" strokeWidth="1.4" />
          <path d="M16.5 15.5H26.5M16.5 22H25M16.5 28H23.5" stroke="#EAF4F1" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "languages":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="30" height="28" rx="4" fill="#073B3A" stroke="#A8DDE0" strokeWidth="2" />
          <circle cx="13.5" cy="18" r="7" stroke="#E5B83F" strokeWidth="2" />
          <ellipse cx="13.5" cy="18" rx="3.2" ry="7" stroke="#A8DDE0" strokeWidth="1.5" />
          <path d="M6.5 18H20.5" stroke="#A8DDE0" strokeWidth="1.5" />
          <rect x="20" y="10" width="11" height="9" rx="2" fill="#102B82" stroke="#EAF4F1" strokeWidth="1.4" />
          <path d="M23 14.5H28M25.5 12.2V16.8" stroke="#35C98A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "skills":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <rect x="4" y="4" width="28" height="28" rx="4" fill="#0B302F" stroke="#A8DDE0" strokeWidth="2" />
          <rect x="11" y="11" width="14" height="14" rx="2" fill="#102B82" stroke="#E5B83F" strokeWidth="2" />
          <rect x="15" y="15" width="6" height="6" rx="1" fill="#35C98A" />
          <path
            d="M14 7V11M22 7V11M14 25V29M22 25V29M7 14H11M7 22H11M25 14H29M25 22H29"
            stroke="#A8DDE0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "contact":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <rect x="3" y="7" width="30" height="22" rx="3" fill="#0B302F" stroke="#A8DDE0" strokeWidth="2" />
          <path d="M4 9L18 19.5L32 9" stroke="#E5B83F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="28" cy="11" r="4.5" fill="#35C98A" stroke="#073B3A" strokeWidth="1.5" />
        </svg>
      );

    case "resume":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <path d="M7 4H22L29 11V32H7V4Z" fill="#0B302F" stroke="#A8DDE0" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 4V11H29" fill="#102B82" stroke="#A8DDE0" strokeWidth="2" strokeLinejoin="round" />
          <rect x="10.5" y="14" width="11" height="4.5" rx="1" fill="#E5B83F" />
          <path d="M11 22.5H25M11 26.5H22" stroke="#EAF4F1" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "terminal":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <rect x="3" y="5" width="30" height="26" rx="3" fill="#051D1C" stroke="#A8DDE0" strokeWidth="2" />
          <rect x="3" y="5" width="30" height="6" rx="2" fill="#102B82" />
          <path d="M9 16.5L14 20.5L9 24.5" stroke="#35C98A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.5 24.5H25" stroke="#E5B83F" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "asciicam":
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
          <rect x="4" y="6" width="28" height="22" rx="3" fill="#051D1C" stroke="#A8DDE0" strokeWidth="2" />
          <circle cx="18" cy="17" r="6.5" fill="#102B82" stroke="#E5B83F" strokeWidth="2" />
          <circle cx="18" cy="17" r="2.5" fill="#35C98A" />
          <circle cx="27" cy="10.5" r="1.5" fill="#35C98A" />
          <path d="M12 31H24" stroke="#A8DDE0" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}
