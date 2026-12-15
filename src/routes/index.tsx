import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ShieldCheck, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SurveyWizard } from "@/components/survey/SurveyWizard";
import { SurveyHeader, headerButtonClass } from "@/components/survey-kit";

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
      <SurveyHeader
        icon={<UtensilsCrossed className="size-5" />}
        title="Consultoría Tecnológica"
        subtitle="Para Cafés y Restaurantes"
        right={
          <Button variant="outline" size="sm" className={headerButtonClass} onClick={() => navigate({ to: "/admin" })}>
            <ShieldCheck className="size-4" /> Admin
          </Button>
        }
      />
      <main className="surface-grid">
        <SurveyWizard />
      </main>
    </div>
  );
}
