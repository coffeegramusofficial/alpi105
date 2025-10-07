import { Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LoadingAnimation() {
  return (
    <Card className="animate-in fade-in slide-in-from-top-4 duration-300 bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700/50">
      <CardContent className="py-12">
        <div className="flex flex-col items-center justify-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <div className="text-center space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              Обрабатываю запрос...
            </p>
            <p className="text-xs text-muted-foreground/60">
              Это может занять несколько секунд
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
