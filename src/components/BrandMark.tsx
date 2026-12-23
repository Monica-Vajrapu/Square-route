interface BrandMarkProps {
  className?: string;
}

/**
 * Vector recreation of Square Route Activated Carbon's signature
 * square-root radical symbol enclosing five brushed-gold carbon granules.
 */
export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 44 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2.5 18.5H7.5L13.5 31L22.5 4.5H41.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="14" r="2.2" fill="#C6983F" />
      <circle cx="32.5" cy="14" r="2.2" fill="#C6983F" />
      <circle cx="28.25" cy="21" r="2.2" fill="#C6983F" />
      <circle cx="24" cy="28" r="2.2" fill="#C6983F" />
      <circle cx="32.5" cy="28" r="2.2" fill="#C6983F" />
    </svg>
  );
}
