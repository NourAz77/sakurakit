import type { ReactNode } from "react";
import { Label, Text } from "../../atoms";

type FormFieldProps = {
  /** Text above the field. */
  label: string;
  /** The `id` of the field inside, so that a click on the label selects it. */
  htmlFor: string;
  /** Adds a red star. It does not make the field required by itself. */
  required?: boolean;
  /** Help text under the field. Hidden while there is an error. */
  hint?: string;
  /** Error message under the field. Also set `invalid` on the field. */
  error?: string;
  children: ReactNode;
};

/**
 * A form field with its label, and a hint or an error message.
 * @example
 * <FormField label="Name" htmlFor="name" error="This field is too short.">
 *   <Input id="name" invalid />
 * </FormField>
 */
const FormField = ({ label, htmlFor, required, hint, error, children }: FormFieldProps) => (
  <div className="flex flex-col gap-1.5">
    <Label htmlFor={htmlFor} required={required}>
      {label}
    </Label>
    {children}
    {(error || hint) && (
      <Text id={`${htmlFor}-message`} as="span" size="sm" tone={error ? "danger" : "muted"} role={error ? "alert" : undefined}>
        {error ?? hint}
      </Text>
    )}
  </div>
);

export default FormField;
