import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export const ResourceSearch = ({
  value,
  onChange,
  placeholder = "Search...",
}: Props) => {
  return (
    <Input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="max-w-sm"
    />
  );
};
