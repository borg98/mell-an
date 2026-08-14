type UnderlineFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "password";
  required?: boolean;
  autoComplete?: string;
  autoFocus?: boolean;
};

export function UnderlineField({
  id,
  name,
  label,
  type = "text",
  required = false,
  autoComplete,
  autoFocus = false,
}: UnderlineFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        className="w-full border-0 border-b border-foreground bg-transparent pb-1 text-foreground outline-none placeholder:text-foreground/40 focus:border-heading-alt"
      />
      <label htmlFor={id} className="text-sm text-foreground">
        {label}
        {required ? " *" : null}
      </label>
    </div>
  );
}
