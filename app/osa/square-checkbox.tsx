type SquareCheckboxProps = {
  id: string;
  name: string;
  label: string;
  defaultChecked?: boolean;
};

export function SquareCheckbox({
  id,
  name,
  label,
  defaultChecked = false,
}: SquareCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-3 text-foreground"
    >
      <span className="relative size-5 shrink-0">
        <input
          id={id}
          name={name}
          type="checkbox"
          defaultChecked={defaultChecked}
          className="peer size-5 appearance-none rounded-sm border border-foreground bg-transparent checked:bg-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="pointer-events-none absolute inset-0 m-auto size-3 text-background opacity-0 peer-checked:opacity-100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 6.5 4.5 9 10 3" />
        </svg>
      </span>
      <span>{label}</span>
    </label>
  );
}
