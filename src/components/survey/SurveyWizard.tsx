import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, ChevronLeft, ChevronRight, Cpu, Globe, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { OptionPicker, PALETTE_CUSTOM_LABEL, PALETTE_PRESETS, SurveyHero, SurveyStepper, ToggleRow, heroSubtitle } from "@/components/survey-kit";
import { BadgePicker, CheckGrid } from "./pickers";
import {
  ADDONS,
  AI_MODULES,
  AUDIENCE,
  BRAND_TONES,
  GATEWAYS,
  PROCESSES,
  SPECIALTIES,
  emptySurvey,
  type SurveyData,
} from "@/lib/consultancy/model";
import { addLead } from "@/lib/consultancy/store";

const STEP_LABELS = [
  "Contacto",
  "Negocio",
  "Presencia digital",
  "Especialidades",
  "Web avanzada",
  "Automatización",
];

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ScopeCard({
  icon: Icon,
  title,
  subtitle,
  checked,
  onChange,
}: {
  icon: typeof Globe;
  title: string;
  subtitle: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return <ToggleRow icon={<Icon className="size-5" />} title={title} subtitle={subtitle} checked={checked} onChange={onChange} />;
}

export function SurveyWizard() {
  const [data, setData] = useState<SurveyData>(emptySurvey);
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const set = <K extends keyof SurveyData>(key: K, value: SurveyData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  const steps = useMemo(() => (data.webScope ? [1, 2, 3, 4, 5, 6] : [1, 2, 6]), [data.webScope]);
  const position = Math.max(steps.indexOf(step), 0);

  const goNext = () => {
    if (step === 1 && (!data.contactName.trim() || !/\S+@\S+\.\S+/.test(data.contactEmail))) {
      toast.error("Complete el nombre y un email de contacto válido.");
      return;
    }
    if (step === 2 && !data.businessName.trim()) {
      toast.error("Ingrese el nombre del café o restaurante.");
      return;
    }
    if (step === 2 && data.audience.length === 0) {
      toast.error("Seleccione al menos un público objetivo.");
      return;
    }
    if (step === 3 && !data.brandTone) {
      toast.error("Seleccione el tono de marca.");
      return;
    }
    if (step === 3 && !data.palette.trim()) {
      toast.error("Elija una paleta de colores o escriba su combinación.");
      return;
    }
    if (step === 3 && data.hasDomain === "si" && !data.domainUrl.trim()) {
      toast.error("Indique el dominio actual.");
      return;
    }
    setStep(steps[Math.min(position + 1, steps.length - 1)] ?? 6);
  };
  const goBack = () => setStep(steps[Math.max(position - 1, 0)] ?? 1);

  const submit = () => {
    addLead(data);
    setDone(true);
  };

  const reset = () => {
    setDone(false);
    setData(emptySurvey);
    setStep(1);
  };

  return (
    <div className="px-4 py-8 sm:py-12">
      <div className="mx-auto mb-6 max-w-3xl">
        <SurveyHero
          title="Diagnóstico tecnológico de su café"
          subtitle={heroSubtitle(steps.length, "café o restaurante")}
        />
        <div className="mt-8">
        <SurveyStepper steps={steps.map((s) => STEP_LABELS[s - 1] ?? "")} current={position} />
        </div>
      </div>

      <div className="mx-auto max-w-3xl">

      <Card className="border-border/80 shadow-sm">
        <CardHeader>
          <CardTitle className="font-display text-base sm:text-xl">
            Paso {position + 1} de 6 · {STEP_LABELS[step - 1]}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {step === 1 && (
            <div className="grid gap-4 duration-300 animate-in fade-in slide-in-from-bottom-2">
              <Field label="Nombre de contacto">
                <Input
                  value={data.contactName}
                  onChange={(e) => set("contactName", e.target.value)}
                  placeholder="María Fernández"
                />
              </Field>
              <Field label="Email de contacto">
                <Input
                  type="email"
                  value={data.contactEmail}
                  onChange={(e) => set("contactEmail", e.target.value)}
                  placeholder="maria@cafesantiago.cl"
                />
              </Field>
              <Field label="Teléfono de contacto">
                <Input
                  type="tel"
                  value={data.contactPhone}
                  onChange={(e) => set("contactPhone", e.target.value)}
                  placeholder="+56 9 1234 5678"
                />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4 duration-300 animate-in fade-in slide-in-from-bottom-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nombre del negocio">
                  <Input value={data.businessName} onChange={(e) => set("businessName", e.target.value)} placeholder="Café Origen" />
                </Field>
                <Field label="Razón social">
                  <Input value={data.legalName} onChange={(e) => set("legalName", e.target.value)} placeholder="Café Origen SpA" />
                </Field>
                <Field label="Dirección">
                  <Input value={data.address} onChange={(e) => set("address", e.target.value)} placeholder="Av. Providencia 1234, Santiago" />
                </Field>
                <Field label="Teléfono del local">
                  <Input type="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+56 2 2345 6789" />
                </Field>
              </div>
              <Field label="Horario de atención">
                <Input
                  value={data.hours}
                  onChange={(e) => set("hours", e.target.value)}
                  placeholder="Lun a Sáb 09:00 - 22:00"
                />
              </Field>
              <Field label="Propuesta de valor / concepto">
                <Textarea
                  rows={3}
                  value={data.valueProp ?? ""}
                  onChange={(e) => set("valueProp", e.target.value)}
                  placeholder="Ej.: Café de especialidad de origen único, en un ambiente tranquilo para trabajar y conversar"
                />
              </Field>
              <Field label="Público objetivo">
                <BadgePicker
                  options={AUDIENCE}
                  value={data.audience}
                  onChange={(v) => set("audience", v)}
                />
              </Field>
              <ScopeCard
                icon={Globe}
                title="Solicitar sitio web"
                subtitle="Sitio corporativo completo con páginas core, Google Maps, WhatsApp, formulario, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales."
                checked={data.webScope}
                onChange={(v) => set("webScope", v)}
              />
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4 duration-300 animate-in fade-in slide-in-from-bottom-2">
              <Field label="¿Tiene dominio propio?">
                <OptionPicker
                  options={["Sí", "No"]}
                  value={data.hasDomain === "si" ? "Sí" : "No"}
                  onChange={(v) => set("hasDomain", v === "Sí" ? "si" : "no")}
                />
              </Field>
              {data.hasDomain === "si" && (
                <Field label="URL del dominio actual">
                  <Input
                    value={data.domainUrl}
                    onChange={(e) => set("domainUrl", e.target.value)}
                    placeholder="https://micafe.cl"
                  />
                </Field>
              )}
              <Field label="Email corporativo">
                <Input
                  type="email"
                  value={data.companyEmail}
                  onChange={(e) => set("companyEmail", e.target.value)}
                  placeholder="contacto@micafe.cl"
                />
              </Field>
              <Field label="Tono de marca">
                <OptionPicker options={BRAND_TONES} value={data.brandTone} onChange={(v) => set("brandTone", v)} />
              </Field>
              <Field label="Preferencia de paleta de colores" hint="Elija una paleta o describa su propia combinación">
                <OptionPicker options={PALETTE_PRESETS} value={data.palette} onChange={(v) => set("palette", v)} custom={PALETTE_CUSTOM_LABEL} />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="duration-300 animate-in fade-in slide-in-from-bottom-2">
              <CheckGrid
                options={SPECIALTIES}
                value={data.specialties}
                onChange={(v) => set("specialties", v)}
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5 duration-300 animate-in fade-in slide-in-from-bottom-2">
              <Field label="Add-ons">
                <CheckGrid options={ADDONS} value={data.addons} onChange={(v) => set("addons", v)} />
              </Field>
              <Field label="Pasarelas de pago">
                <CheckGrid options={GATEWAYS} value={data.gateways} onChange={(v) => set("gateways", v)} />
              </Field>
              <Field label="Módulos de IA">
                <CheckGrid
                  options={AI_MODULES}
                  value={data.aiModules}
                  onChange={(v) => set("aiModules", v)}
                />
              </Field>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5 duration-300 animate-in fade-in slide-in-from-bottom-2">
              <ScopeCard
                icon={Cpu}
                title="Solicitar Automatización Operativa"
                subtitle="Diagnóstico de cuellos de botella y roadmap modular por fases: SII, Fintoc/Belvo, ERP, Previred, OCR."
                checked={data.automationScope}
                onChange={(v) => set("automationScope", v)}
              />
              {data.automationScope && (
                <Field label="Procesos operativos a automatizar">
                  <CheckGrid
                    options={PROCESSES}
                    value={data.processes}
                    onChange={(v) => set("processes", v)}
                  />
                </Field>
              )}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
            {position > 0 ? (
              <Button variant="outline" onClick={goBack}>
                <ChevronLeft className="size-4" /> Atrás
              </Button>
            ) : (
              <span />
            )}
            {step === 6 ? (
              <Button onClick={submit}>
                <Send className="size-4" /> Solicitar diagnóstico y propuesta
              </Button>
            ) : (
              <Button onClick={goNext}>
                Siguiente <ChevronRight className="size-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <p className="px-4 pb-8 text-center text-xs text-muted-foreground sm:pb-12">
        Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros.
      </p>
      </div>

      <Dialog open={done} onOpenChange={(o) => (!o ? reset() : undefined)}>
        <DialogContent className="max-w-md text-center">
          <div className="flex flex-col items-center gap-3 py-2">
            <CheckCircle2 className="size-14 text-emerald-600" />
            <h2 className="font-display text-xl font-bold">Diagnóstico recibido</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Hemos recibido su solicitud. Un consultor revisará sus respuestas y le enviará una propuesta
              personalizada por email en las próximas 48 horas hábiles.
            </p>
            <Button className="mt-2 w-full" onClick={reset}>
              Volver
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}