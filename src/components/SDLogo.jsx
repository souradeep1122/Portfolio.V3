export default function SDLogo({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left half: Geometric S */}
      <path
        fill="currentColor"
        d="M48.5 5 L4 49.5 L13 58.5 H35 V73 L31 69 V62 H16.5 L48.5 94 V42.5 H27 L37 32.5 V37.5 H48.5 V5 Z"
      />
      {/* Right half: Geometric D */}
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M51.5 5 L96 49.5 L51.5 94 V5 Z M62.5 31.5 V67.5 L80.5 49.5 L62.5 31.5 Z"
      />
    </svg>
  );
}
