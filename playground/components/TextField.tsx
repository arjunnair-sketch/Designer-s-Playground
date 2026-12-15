import { Icon } from "./Icon";

type TextFieldProps = {
  name: string;
  label: string;
  type?: "text" | "search" | "password";
  icon?: string;
  defaultValue?: string;
  autoFocus?: boolean;
  autoComplete?: string;
  required?: boolean;
  large?: boolean;
  error?: boolean;
};

/**
 * Pantheon Text Input: an outlined field whose label sits inside it when empty
 * and floats up into a notch in the border when focused or filled.
 * Never a separate label row above the field.
 */
export function TextField({ name, label, type = "text", icon, defaultValue, autoFocus, autoComplete, required, large, error }: TextFieldProps) {
  const id = `field-${name}`;
  const cls = ["pt-field", icon && "has-icon", large && "pt-field-lg", error && "is-error"].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {icon && <Icon name={icon} size={20} />}
      <input
        id={id}
        name={name}
        type={type}
        placeholder=" "
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error || undefined}
      />
      <label htmlFor={id}>{label}</label>
      <fieldset aria-hidden="true">
        <legend>
          <span>{label}</span>
        </legend>
      </fieldset>
    </div>
  );
}
