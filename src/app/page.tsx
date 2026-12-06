import { ResourceDirectoryCard } from "@/components/layout/resource-directory-card";
import { getNavigationGroups } from "@/config/resources";

export default function HomePage() {
  const groups = getNavigationGroups();
  const totalResources = groups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Resource Directory
        </h1>
        <p className="text-sm text-muted-foreground">
          Browse and manage all {totalResources} registered resources.
        </p>
      </div>

      <div className="space-y-8">
        {groups.map((group) => (
          <section key={group.id} className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h2 className="text-base font-semibold">{group.label}</h2>
              <span className="text-xs text-muted-foreground">
                {group.items.length} resources
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => (
                <ResourceDirectoryCard key={item.name} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
