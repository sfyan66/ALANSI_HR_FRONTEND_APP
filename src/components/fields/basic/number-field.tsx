import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type NumberFieldProps = {
  label: string;
  value?: number;
  onChange: (value: number | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
};

export const NumberField = ({
  label,
  value,
  onChange,
  placeholder,
  disabled,
  required,
  error,
  min,
  max,
  step,
  className,
}: NumberFieldProps) => {
  const id = useId();

  return (
    <div className={className}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>

      <Input
        id={id}
        type="number"
        value={value ?? ""}
        onChange={(event) => {
          const rawValue = event.target.value;
          onChange(rawValue === "" ? undefined : Number(rawValue));
        }}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        min={min}
        max={max}
        step={step}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />

      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};
