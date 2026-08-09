"use client";

type ScrollDownArrowProps = {
  targetId: string;
  className?: string;
};

export function ScrollDownArrow({ targetId, className }: ScrollDownArrowProps) {
  function handleClick() {
    const target = document.getElementById(targetId);
    if (!target) return;

    const header = document.getElementById("site-header");
    const offset = header?.getBoundingClientRect().height ?? 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scrolla ner för mer information"
      className={`scroll-down-arrow text-heading cursor-pointer border-0 bg-transparent p-2 ${className ?? ""}`}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 9l6 6 6-6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
