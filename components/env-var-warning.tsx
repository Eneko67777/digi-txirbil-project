import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export function EnvVarWarning() {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-4">
      <Badge variant="outline" className="max-w-full whitespace-normal font-normal">
        Supabase environment variables required
      </Badge>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" className="min-h-11" disabled>
          Sign in
        </Button>
        <Button size="sm" variant="default" className="min-h-11" disabled>
          Sign up
        </Button>
      </div>
    </div>
  );
}
