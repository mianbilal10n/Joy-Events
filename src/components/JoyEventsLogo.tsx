import React from 'react';

interface JoyEventsLogoProps {
  variant?: 'primary' | 'horizontal' | 'monogram';
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Joy Events Logo System
 * Inspired by the supplied circular ornamental gold crest featuring serif JOY lettering,
 * delicate floral botanical elements, and fine gold linework.
 */
export const JoyEventsLogo: React.FC<JoyEventsLogoProps> = ({
  variant = 'horizontal',
  theme = 'light',
  className = '',
}) => {
  const textPrimary = theme === 'dark' ? '#FAF8F3' : '#24211D';
  const textSecondary = theme === 'dark' ? '#D9C28E' : '#3A3025';
  const goldPrimary = theme === 'dark' ? '#D9C28E' : '#C6A15B';
  const goldAccent = theme === 'dark' ? '#C6A15B' : '#A77B36';

  if (variant === 'monogram') {
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Joy Events Monogram"
      >
        <circle cx="40" cy="40" r="37" stroke={goldPrimary} strokeWidth="1.25" />
        <circle
          cx="40"
          cy="40"
          r="32"
          stroke={goldAccent}
          strokeWidth="0.75"
          strokeDasharray="2 2.5"
        />
        {/* Top delicate floral sprig */}
        <path
          d="M40 9.5C41.8 12.2 41.8 14.9 40 17C38.2 14.9 38.2 12.2 40 9.5Z"
          fill={goldPrimary}
        />
        <path
          d="M33.5 12C36.3 13.4 37.5 15.6 36.7 18.1C34 17.2 32.6 14.8 33.5 12Z"
          fill={goldAccent}
          opacity="0.85"
        />
        <path
          d="M46.5 12C47.4 14.8 46 17.2 43.3 18.1C42.5 15.6 43.7 13.4 46.5 12Z"
          fill={goldAccent}
          opacity="0.85"
        />
        <text
          x="40"
          y="46.5"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="21"
          fontWeight="500"
          letterSpacing="2.5"
          fill={textPrimary}
        >
          JOY
        </text>
        <line x1="25" y1="53" x2="55" y2="53" stroke={goldPrimary} strokeWidth="0.85" />
      </svg>
    );
  }

  if (variant === 'primary') {
    return (
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Joy Events Logo"
      >
        {/* Outer & inner ornamental circles */}
        <circle cx="90" cy="90" r="82" stroke={goldPrimary} strokeWidth="1.2" />
        <circle cx="90" cy="90" r="76" stroke={goldAccent} strokeWidth="0.65" />
        <circle
          cx="90"
          cy="90"
          r="69"
          stroke={goldPrimary}
          strokeWidth="0.65"
          strokeDasharray="1.5 3"
        />

        {/* Delicate top botanical floral crown */}
        <path
          d="M90 12C93 17.2 93 22 90 26.2C87 22 87 17.2 90 12Z"
          fill={goldPrimary}
        />
        <path
          d="M78 15.5C83.2 18.2 85.4 22.4 83.8 27.2C78.8 25.4 76.2 21 78 15.5Z"
          fill={goldAccent}
          opacity="0.9"
        />
        <path
          d="M102 15.5C103.8 21 101.2 25.4 96.2 27.2C94.6 22.4 96.8 18.2 102 15.5Z"
          fill={goldAccent}
          opacity="0.9"
        />
        <path
          d="M66 23C71 23.5 74.8 26.5 75.5 30.8C70.8 31 67.2 28.2 66 23Z"
          stroke={goldPrimary}
          strokeWidth="0.9"
        />
        <path
          d="M114 23C112.8 28.2 109.2 31 104.5 30.8C105.2 26.5 109 23.5 114 23Z"
          stroke={goldPrimary}
          strokeWidth="0.9"
        />

        {/* Delicate bottom flourish */}
        <path
          d="M64 147C74 154 106 154 116 147"
          stroke={goldPrimary}
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <circle cx="90" cy="153" r="2.2" fill={goldPrimary} />
        <circle cx="77" cy="151" r="1.3" fill={goldAccent} />
        <circle cx="103" cy="151" r="1.3" fill={goldAccent} />

        {/* JOY serif wordmark */}
        <text
          x="90"
          y="96"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="44"
          fontWeight="500"
          letterSpacing="6"
          fill={textPrimary}
        >
          JOY
        </text>

        {/* Ornamental divider */}
        <line x1="52" y1="108" x2="128" y2="108" stroke={goldPrimary} strokeWidth="0.85" />

        {/* EVENTS tracking */}
        <text
          x="90"
          y="125"
          textAnchor="middle"
          fontFamily="'DM Sans', sans-serif"
          fontSize="11"
          fontWeight="500"
          letterSpacing="5"
          fill={textSecondary}
        >
          EVENTS
        </text>
      </svg>
    );
  }

  // Horizontal website logo (clean, single-line lockup for Top Bar / Footer)
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 shrink-0"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="22" stroke={goldPrimary} strokeWidth="1.2" />
        <circle
          cx="24"
          cy="24"
          r="18.5"
          stroke={goldAccent}
          strokeWidth="0.65"
          strokeDasharray="1.5 2"
        />
        <path
          d="M24 5.5C25.2 7.5 25.2 9.4 24 11C22.8 9.4 22.8 7.5 24 5.5Z"
          fill={goldPrimary}
        />
        <path
          d="M19.5 7.5C21.5 8.6 22.3 10.2 21.7 12C19.8 11.4 18.8 9.6 19.5 7.5Z"
          fill={goldAccent}
          opacity="0.85"
        />
        <path
          d="M28.5 7.5C29.2 9.6 28.2 11.4 26.3 12C25.7 10.2 26.5 8.6 28.5 7.5Z"
          fill={goldAccent}
          opacity="0.85"
        />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="12.5"
          fontWeight="600"
          letterSpacing="1.2"
          fill={textPrimary}
        >
          JOY
        </text>
        <line x1="15" y1="33.5" x2="33" y2="33.5" stroke={goldPrimary} strokeWidth="0.75" />
      </svg>
      <span
        className="font-serif text-xl sm:text-2xl font-medium tracking-[0.06em] whitespace-nowrap"
        style={{ color: textPrimary }}
      >
        Joy Events
      </span>
    </span>
  );
};
