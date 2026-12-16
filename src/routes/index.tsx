import { createFileRoute } from "@tanstack/react-router";
import { UtensilsCrossed } from "lucide-react";
import { SurveyWizard } from "@/components/survey/SurveyWizard";
import { SurveyHeader } from "@/components/survey-kit";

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
  return (
    <div className="min-h-screen bg-background">
      <SurveyHeader
        icon={<UtensilsCrossed className="size-5" />}
        title="Consultoría Tecnológica"
        subtitle="Para Cafés y Restaurantes"
      />
      <main className="surface-grid">
        <SurveyWizard />
      </main>
    </div>
  );
}
