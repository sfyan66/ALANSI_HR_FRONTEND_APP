import { SelectField } from "./select-field";
import type { FieldOption } from "./types";

type RelationFieldProps = {
  label: string;
  value?: string | null;
  onChange: (value: string | null) => void;
  options: FieldOption[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  className?: string;
};

export const RelationField = ({
  value,
  onChange,
  ...props
}: RelationFieldProps) => {
  return (
    <SelectField
      {...props}
      value={value ?? ""}
      onChange={(nextValue) => onChange(nextValue || null)}
    />
  );
};
