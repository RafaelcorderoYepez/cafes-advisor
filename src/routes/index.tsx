import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ShieldCheck, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SurveyWizard } from "@/components/survey/SurveyWizard";

const title = "Consultoría Tecnológica para Cafés y Restaurantes | Santiago";
const description =
  "Diagnóstico digital y propuesta comercial para cafés y restaurantes en Santiago: sitio web WCAG 2.1 AA, pasarelas de pago, IA y automatización operativa SII.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-5">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
              <UtensilsCrossed className="size-6" />
            </span>
            <div>
              <h1 className="font-display text-lg font-bold tracking-tight sm:text-xl">
                Consultoría Tecnológica
              </h1>
              <p className="text-xs text-ink-foreground/70 sm:text-sm">Para Cafés y Restaurantes</p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={() => navigate({ to: "/admin" })}>
            <ShieldCheck className="size-4" /> Admin
          </Button>
        </div>
      </header>
      <main className="surface-grid">
        <SurveyWizard />
      </main>
    </div>
  );
}
