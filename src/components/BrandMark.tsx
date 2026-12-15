export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#0071E3" />
      <path
        d="M6.1 25.5L11.4 10.5H14.5L19.8 25.5H16.7L12.95 14.89L9.2 25.5H6.1Z"
        fill="#FFFFFF"
      />
      <path d="M9.8 20H16.1V22.4H9.8V20Z" fill="#FFFFFF" />
      <path
        d="M16.2 10.5H19.3L23.05 21.11L26.8 10.5H29.9L24.6 25.5H21.5L16.2 10.5Z"
        fill="#FFFFFF"
      />
      <path d="M19.9 13.6H26.2V16H19.9V13.6Z" fill="#FFFFFF" />
    </svg>
  );
}
