import { smoothScrollToId } from './ScrollReveal';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
}

export function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault();
        smoothScrollToId('home', 0);
      }}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F46] rounded-md"
      aria-label="Real Work Properties Home"
    >
      <svg
        width="36"
        height="34"
        viewBox="0 0 36 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <path
          d="M4 16L18 4L32 16"
          stroke={isLight ? '#F8F5EE' : '#17382B'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 14V29H27.5V14"
          stroke={isLight ? '#F8F5EE' : '#17382B'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 29V20.5C13 18.567 14.567 17 16.5 17H19.5C21.433 17 23 18.567 23 20.5V29"
          stroke="#C89F52"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M18 17V29"
          stroke="#C89F52"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <circle cx="18" cy="11.5" r="1.4" fill="#C89F52" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.28rem] font-semibold tracking-tight ${
            isLight ? 'text-[#FAF8F3]' : 'text-[#17382B]'
          }`}
        >
          Real Work
        </span>
        <span
          className={`text-[9px] font-semibold tracking-[0.24em] uppercase mt-0.5 ${
            isLight ? 'text-[#D1AE65]' : 'text-[#6D6557]'
          }`}
        >
          Properties
        </span>
      </span>
    </a>
  );
}
