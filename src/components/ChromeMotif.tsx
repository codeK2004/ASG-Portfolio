interface ChromeStarProps {
  className?: string;
}

export function ChromeStar({ className = 'w-4 h-4' }: ChromeStarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1C12.5 7.4 16.6 11.5 23 12C16.6 12.5 12.5 16.6 12 23C11.5 16.6 7.4 12.5 1 12C7.4 11.5 11.5 7.4 12 1Z" />
    </svg>
  );
}
