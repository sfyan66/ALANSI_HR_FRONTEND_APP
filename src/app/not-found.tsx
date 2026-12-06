import { FileQuestion } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border bg-card p-10 text-center">
      <FileQuestion className="size-10 text-muted-foreground" />
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">Page Not Found</h1>
        <p className="text-sm text-muted-foreground">
          The page or resource you requested could not be found.
        </p>
      </div>
      <Button variant="outline" render={<Link href="/" />}>
        Back to Resource Directory
      </Button>
    </div>
  );
}
