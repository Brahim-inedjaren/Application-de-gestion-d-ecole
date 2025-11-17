export default function Logo({ className = "w-24 h-24" }) {
  return (
    <svg
      className={className}
      width="150"
      zoomAndPan="magnify"
      viewBox="0 0 375 200"
      preserveAspectRatio="xMidYMid meet"
      version="1.0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="clip1">
          <path d="M6.58 79h79.42v72H6.58z" />
        </clipPath>
        <clipPath id="clip2">
          <path d="M37 24.5h64v65.5H37z" />
        </clipPath>
        <clipPath id="clip3">
          <path d="M67 67h83v133.5H67z" />
        </clipPath>
        <clipPath id="clip4">
          <path d="M324 46h44.73v17H324z" />
        </clipPath>
        <clipPath id="clip5">
          <path d="M265.78 93h44.22v16H265.78z" />
        </clipPath>
        <clipPath id="clip6">
          <path d="M284 43.3h66v69.52H284z" />
        </clipPath>
      </defs>
      {/* White main building shape */}
      <g clipPath="url(#clip1)">
        <path fill="#ffffff" d="M6.58 79.92c24.59 13.23 41.45 27.09 48.36 43.95 3.82 9.27 6.64 18.36 9.64 27.04-0.96-20.09 7.55-40 20.54-55.36-5.23 2.72-10.13 4.54-14.63 4.54-20.31 0-20.08-21.72-63.9-20.07z" />
      </g>
      {/* Yellow circular accent */}
      <g clipPath="url(#clip2)">
        <circle cx="70" cy="67" r="40" fill="#ffdf00" />
      </g>
      {/* Yellow book inside */}
      <g clipPath="url(#clip3)">
        <path fill="#ffdf00" d="M100.39 200.45c-22.67-60.49-17.67-96.62 49.41-132.66-65.58-2.32-119.25 93.66-49.41 132.66z" />
      </g>
      {/* White text: SCHOOL */}
      <g fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="36" fontWeight="bold">
        <text x="100" y="170">SCHOOL</text>
      </g>
      {/* Yellow underline */}
      <line x1="90" y1="175" x2="200" y2="175" stroke="#ffdf00" strokeWidth="4" />
    </svg>
  );
}