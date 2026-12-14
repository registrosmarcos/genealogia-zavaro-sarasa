export function EmblemaFamiliar({
  className = 'w-9 h-9',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sello de doble anillo */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="#8A6724"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <circle
        cx="32"
        cy="32"
        r="24.5"
        stroke="#0F5F63"
        strokeWidth="1.5"
      />

      {/* Marcas cardinales de rosa de los vientos entre anillos */}
      <line x1="32" y1="3" x2="32" y2="7.5" stroke="#8A6724" strokeWidth="1.25" />
      <line x1="32" y1="56.5" x2="32" y2="61" stroke="#8A6724" strokeWidth="1.25" />
      <line x1="3" y1="32" x2="7.5" y2="32" stroke="#8A6724" strokeWidth="1.25" />
      <line x1="56.5" y1="32" x2="61" y2="32" stroke="#8A6724" strokeWidth="1.25" />

      {/* Rosa de los vientos geométrica interior */}
      <polygon
        points="32,12 34.4,29.6 52,32 34.4,34.4 32,52 29.6,34.4 12,32 29.6,29.6"
        stroke="#8A6724"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        fill="#8A6724"
        fillOpacity="0.08"
      />

      {/* 5 raíces / líneas entrelazadas que convergen hacia el eje central */}
      <path
        d="M15 44 C19 36, 25 35, 32 30"
        stroke="#0F5F63"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M22.5 48.5 C24.5 39, 28 36, 32 30"
        stroke="#8A6724"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M32 50 L32 18"
        stroke="#0F5F63"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M41.5 48.5 C39.5 39, 36 36, 32 30"
        stroke="#8A6724"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M49 44 C45 36, 39 35, 32 30"
        stroke="#0F5F63"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Nudo romboidal de convergencia */}
      <polygon
        points="32,26.2 35.8,30 32,33.8 28.2,30"
        fill="#F7F4EE"
        stroke="#0F5F63"
        strokeWidth="1.5"
      />
      <circle cx="32" cy="16" r="1.8" fill="#8A6724" />
    </svg>
  );
}
