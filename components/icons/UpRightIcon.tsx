export default function UpRightIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 24 24"  
      transform="scale(-1,1)"
    >
      <path d="M11.84 4.94a.55.55 0 0 0-.39-.94H4v7.45c0 .49.59.73.94.39L7.68 9.1l10.61 10.61 1.41-1.41L9.09 7.68l2.74-2.74Z"></path>
    </svg>
  );
}