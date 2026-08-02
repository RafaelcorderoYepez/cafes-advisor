import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Copy, Download, Mail, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Markdown } from "@/components/Markdown";
import { CLP, totals, type ConsultantData, type LeadRecord } from "@/lib/consultancy/model";
import { buildBlueprint, buildPRD, buildProposal } from "@/lib/consultancy/markdown";
import { updateLead } from "@/lib/consultancy/store";

function PriceRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="space-y-1">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      <div className="flex items-center gap-2">
        <Input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-9"
        />
        <span className="w-28 shrink-0 text-right text-xs text-muted-foreground">{CLP(value)}</span>
      </div>
    </div>
  );
}

export function RequestDetail({ lead, onBack }: { lead: LeadRecord; onBack: () => void }) {
  const [draft, setDraft] = useState<ConsultantData>(lead.consultant);
  useEffect(() => setDraft(lead.consultant), [lead.id, lead.consultant]);

  const current: LeadRecord = useMemo(() => ({ ...lead, consultant: draft }), [lead, draft]);
  const t = totals(draft.pricing);
  const s = lead.survey;

  const docs = {
    prd: buildPRD(current),
    blueprint: buildBlueprint(current),
    proposal: buildProposal(current),
  };

  const copy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copiado al portapapeles`);
  };

  const save = () => {
    updateLead(lead.id, { consultant: draft, estado: lead.estado === "nuevo" ? "revision" : lead.estado });
    toast.success("Cambios guardados");
  };

  const sendEmail = () => {
    updateLead(lead.id, { consultant: draft, estado: "enviado" });
    const body = encodeURIComponent(
      `Estimado/a ${s.contactName},\n\nAdjuntamos la propuesta comercial para ${s.businessName}.\n\nInversión total (IVA incluido): ${CLP(t.total)}\nTérminos de pago: ${draft.paymentTerms}\n\nQuedamos atentos.\n\nConsultoría Tecnológica`,
    );
    window.location.href = `mailto:${s.contactEmail}?subject=${encodeURIComponent(
      `Propuesta comercial — ${s.businessName}`,
    )}&body=${body}`;
    toast.success("Propuesta marcada como enviada");
  };

  const badges = [
    ...(s.webScope ? ["Alcance web"] : []),
    ...(s.automationScope ? ["Automatización"] : []),
    ...s.gateways,
    ...s.aiModules,
    ...s.processes,
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 print:hidden">
        <div className="flex items-start gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} aria-label="Volver">
            <ArrowLeft className="size-4" />
          </Button>
          <div>
            <h2 className="font-display text-xl font-bold">Restaurante: {s.businessName || "—"}</h2>
            <p className="text-sm text-muted-foreground">
              {s.contactName} — {s.contactEmail}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={save}>
            <Save className="size-4" /> Guardar
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Download className="size-4" /> Descargar PDF
          </Button>
          <Button size="sm" onClick={sendEmail}>
            <Mail className="size-4" /> Aprobar y enviar propuesta
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[35fr_65fr]">
        <div className="space-y-4 print:hidden">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Diagnóstico</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5">
              {badges.length ? (
                badges.map((b) => (
                  <Badge key={b} variant="secondary" className="font-normal">
                    {b}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Sin selecciones.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Motor de precios</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <PriceRow
                label="Sitio web base (CLP)"
                value={draft.pricing.baseWeb}
                onChange={(n) => setDraft({ ...draft, pricing: { ...draft.pricing, baseWeb: n } })}
              />
              <PriceRow
                label="Add-ons y módulos"
                value={draft.pricing.addons}
                onChange={(n) => setDraft({ ...draft, pricing: { ...draft.pricing, addons: n } })}
              />
              <PriceRow
                label="Implementación automatización"
                value={draft.pricing.automation}
                onChange={(n) => setDraft({ ...draft, pricing: { ...draft.pricing, automation: n } })}
              />
              <PriceRow
                label="Retainer mensual / SLA"
                value={draft.pricing.retainer}
                onChange={(n) => setDraft({ ...draft, pricing: { ...draft.pricing, retainer: n } })}
              />
              <div className="mt-2 space-y-1 rounded-xl bg-secondary p-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{CLP(t.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IVA 19%</span>
                  <span>{CLP(t.iva)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-1 font-semibold">
                  <span>Total inversión</span>
                  <span className="text-primary">{CLP(t.total)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Notas y condiciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Términos de pago</Label>
                <Input
                  value={draft.paymentTerms}
                  onChange={(e) => setDraft({ ...draft, paymentTerms: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Observaciones del consultor</Label>
                <Textarea
                  rows={5}
                  value={draft.notes}
                  onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                  placeholder="Notas internas y compromisos con el cliente…"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="prd">
              <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
                <TabsList>
                  <TabsTrigger value="prd">Website PRD</TabsTrigger>
                  <TabsTrigger value="blueprint">Automation Blueprint</TabsTrigger>
                  <TabsTrigger value="proposal">Propuesta Comercial</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="prd" className="duration-300 animate-in fade-in">
                <Button
                  variant="outline"
                  size="sm"
                  className="mb-4 print:hidden"
                  onClick={() => copy(docs.prd, "PRD")}
                >
                  <Copy className="size-4" /> Copiar PRD (.md)
                </Button>
                <Markdown source={docs.prd} />
              </TabsContent>
              <TabsContent value="blueprint" className="duration-300 animate-in fade-in">
                <Button
                  variant="outline"
                  size="sm"
                  className="mb-4 print:hidden"
                  onClick={() => copy(docs.blueprint, "Blueprint")}
                >
                  <Copy className="size-4" /> Copiar Blueprint (.md)
                </Button>
                <Markdown source={docs.blueprint} />
              </TabsContent>
              <TabsContent value="proposal" className="duration-300 animate-in fade-in">
                <Button
                  variant="outline"
                  size="sm"
                  className="mb-4 print:hidden"
                  onClick={() => copy(docs.proposal, "Propuesta")}
                >
                  <Copy className="size-4" /> Copiar Propuesta (.md)
                </Button>
                <Markdown source={docs.proposal} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}