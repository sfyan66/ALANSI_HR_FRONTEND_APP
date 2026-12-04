import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type BooleanFieldProps = {
  label: string;
  value?: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  className?: string;
};

export const BooleanField = ({
  label,
  value = false,
  onChange,
  disabled,
  required,
  error,
  className,
}: BooleanFieldProps) => {
  const id = useId();

  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <Checkbox
          id={id}
          checked={value}
          onCheckedChange={(checked) => onChange(checked === true)}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />

        <Label htmlFor={id}>
          {label}
          {required && <span className="text-destructive"> *</span>}
        </Label>
      </div>

      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};
