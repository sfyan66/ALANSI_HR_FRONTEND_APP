import { Button } from "@/components/ui/button";

type Props = {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

export const ResourceRowActions = ({ onView, onEdit, onDelete }: Props) => {
  return (
    <div className="flex items-center gap-2">
      {onView && (
        <Button type="button" variant="ghost" size="sm" onClick={onView}>
          View
        </Button>
      )}

      {onEdit && (
        <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
          Edit
        </Button>
      )}

      {onDelete && (
        <Button
          type="button"
          variant="destructive"
          size="sm"
          onClick={onDelete}
        >
          Delete
        </Button>
      )}
    </div>
  );
};
