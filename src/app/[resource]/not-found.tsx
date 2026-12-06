import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ResourceNotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border bg-card p-10 text-center">
      <AlertCircle className="size-10 text-destructive" />
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">Resource Not Found</h1>
        <p className="text-sm text-muted-foreground">
          The requested resource is not registered in this application.
        </p>
      </div>
      <Button variant="outline" render={<Link href="/" />}>
        Browse Available Resources
      </Button>
    </div>
  );
}
