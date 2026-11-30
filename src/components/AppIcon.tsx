export type AppIconName =
  | 'layers'
  | 'menu'
  | 'upload'
  | 'save'
  | 'trash'
  | 'sliders'
  | 'eye'
  | 'eye-off'
  | 'copy'
  | 'download'
  | 'share'
  | 'plus'
  | 'search'
  | 'edit'
  | 'check'
  | 'x'
  | 'archive'
  | 'users'
  | 'align-left'
  | 'align-center'
  | 'align-right'
  | 'center-x'
  | 'poster';

interface AppIconProps {
  name: AppIconName;
  className?: string;
}

export function AppIcon({ name, className = 'h-4 w-4' }: AppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {name === 'layers' && (
        <>
          <path d="M12 3 3 8l9 5 9-5-9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </>
      )}
      {name === 'menu' && (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
      {name === 'upload' && (
        <>
          <path d="M12 15V4" />
          <path d="m7 9 5-5 5 5" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </>
      )}
      {name === 'save' && (
        <>
          <path d="M5 4h11l3 3v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
          <path d="M8 4v5h7V4" />
          <path d="M8 20v-6h8v6" />
        </>
      )}
      {name === 'trash' && (
        <>
          <path d="M4 7h16" />
          <path d="M9 7V4h6v3" />
          <path d="M6 7l1 13h10l1-13" />
        </>
      )}
      {name === 'sliders' && (
        <>
          <path d="M4 7h16" />
          <path d="M4 17h16" />
          <circle cx="9" cy="7" r="2" fill="currentColor" />
          <circle cx="15" cy="17" r="2" fill="currentColor" />
        </>
      )}
      {name === 'eye' && (
        <>
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      )}
      {name === 'eye-off' && (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.5 6.2A10.7 10.7 0 0 1 12 6c6.5 0 10 6 10 6a16.8 16.8 0 0 1-3.3 4.1" />
          <path d="M6.6 6.6C4 8.4 2 12 2 12s3.5 6 10 6c1.5 0 2.9-.3 4.1-.8" />
        </>
      )}
      {name === 'copy' && (
        <>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </>
      )}
      {name === 'download' && (
        <>
          <path d="M12 4v11" />
          <path d="m7 10 5 5 5-5" />
          <path d="M4 19h16" />
        </>
      )}
      {name === 'share' && (
        <>
          <circle cx="18" cy="5" r="2.5" />
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="19" r="2.5" />
          <path d="m8.3 10.8 7.4-4.6" />
          <path d="m8.3 13.2 7.4 4.6" />
        </>
      )}
      {name === 'plus' && (
        <>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </>
      )}
      {name === 'search' && (
        <>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.2-4.2" />
        </>
      )}
      {name === 'edit' && (
        <>
          <path d="M14.5 4.5 19.5 9.5 8 21H3v-5L14.5 4.5Z" />
        </>
      )}
      {name === 'check' && <path d="m5 12.5 4.5 4.5L19 7" />}
      {name === 'x' && (
        <>
          <path d="m6 6 12 12" />
          <path d="m18 6-12 12" />
        </>
      )}
      {name === 'archive' && (
        <>
          <rect x="3" y="4" width="18" height="4" rx="1" />
          <path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
          <path d="M10 13h4" />
        </>
      )}
      {name === 'users' && (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 19a6 6 0 0 1 12 0" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M17.5 13.5A4.5 4.5 0 0 1 21 18" />
        </>
      )}
      {name === 'align-left' && (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h10" />
          <path d="M4 18h14" />
        </>
      )}
      {name === 'align-center' && (
        <>
          <path d="M4 6h16" />
          <path d="M7 12h10" />
          <path d="M5 18h14" />
        </>
      )}
      {name === 'align-right' && (
        <>
          <path d="M4 6h16" />
          <path d="M10 12h10" />
          <path d="M6 18h14" />
        </>
      )}
      {name === 'center-x' && (
        <>
          <path d="M12 4v16" />
          <path d="m4 12 4-3v6l-4-3Z" />
          <path d="m20 12-4-3v6l4-3Z" />
        </>
      )}
      {name === 'poster' && (
        <>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8.5 8h7" />
          <path d="M8.5 12h7" />
          <path d="M8.5 16h4" />
        </>
      )}
    </svg>
  );
}
