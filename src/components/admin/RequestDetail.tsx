import { useEffect, useState } from "react";
import { ArrowLeft, Copy, Download, Mail, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Markdown } from "@/components/Markdown";
import { CLP, computeQuote, type ConsultantData, type LeadRecord } from "@/lib/consultancy/model";
import { DiagnosticCard } from "@/components/admin/DiagnosticCard";
import { PricingEngine } from "@/components/admin/PricingEngine";
import { buildBlueprint, buildPRD, buildProposal } from "@/lib/consultancy/markdown";
import { updateLead } from "@/lib/consultancy/store";

import { printProposal } from "@/lib/proposal-document";
export function RequestDetail({ lead, onBack }: { lead: LeadRecord; onBack: () => void }) {
  const [draft, setDraft] = useState<ConsultantData>(lead.consultant);
  useEffect(() => setDraft(lead.consultant), [lead.id, lead.consultant]);

  const s = lead.survey;
  const q = computeQuote(s, draft.pricing);
  const otherAmt = (auto: boolean) =>
    q.lines
      .filter((l) => l.id.startsWith("other:") && l.id.includes(":automatización:") === auto)
      .reduce((a, l) => a + l.amount, 0);
  const synced: ConsultantData = {
    ...draft,
    pricing: {
      ...draft.pricing,
      baseWeb: q.lines[0]?.amount ?? 0,
      addons: (q.lines[1]?.amount ?? 0) + (q.lines[3]?.amount ?? 0) + (q.lines[4]?.amount ?? 0) + (q.lines[5]?.amount ?? 0) + otherAmt(false),
      automation: (q.lines[2]?.amount ?? 0) + otherAmt(true),
      retainer: q.retainer,
    },
  };
  const current: LeadRecord = { ...lead, consultant: synced };

  const docs = {
    prd: buildPRD(current),
    blueprint: buildBlueprint(current),
    proposal: buildProposal(current),
  };

  const [docTab, setDocTab] = useState("prd");
  const printCurrentDoc = () => {
    const byTab: Record<string, { title: string; md: string }> = {
      prd: { title: "Website PRD", md: docs.prd },
      blueprint: { title: "Automation Blueprint", md: docs.blueprint },
      proposal: { title: "Propuesta Comercial", md: docs.proposal },
    };
    const d = byTab[docTab] ?? byTab["proposal"]!;
    printProposal({ title: d.title, markdown: d.md, sector: "cafes_restaurantes", clientName: s.businessName });
  };

  const copy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copiado al portapapeles`);
  };

  const save = () => {
    updateLead(lead.id, { consultant: synced, estado: lead.estado === "nuevo" ? "revision" : lead.estado });
    toast.success("Cambios guardados");
  };

  const sendEmail = () => {
    updateLead(lead.id, { consultant: synced, estado: "enviado" });
    const body = encodeURIComponent(
      `Estimado/a ${s.contactName},\n\nAdjuntamos la propuesta comercial para ${s.businessName}.\n\nInversión total (IVA incluido): ${CLP(q.total)}\nTérminos de pago: ${draft.paymentTerms}\n\nQuedamos atentos.\n\nConsultoría Tecnológica`,
    );
    window.location.href = `mailto:${s.contactEmail}?subject=${encodeURIComponent(
      `Propuesta comercial — ${s.businessName}`,
    )}&body=${body}`;
    toast.success("Propuesta marcada como enviada");
  };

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
          <Button variant="outline" size="sm" onClick={printCurrentDoc}>
            <Download className="size-4" /> Descargar PDF
          </Button>
          <Button size="sm" onClick={sendEmail}>
            <Mail className="size-4" /> Aprobar y enviar propuesta
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[35fr_65fr]">
        <div className="space-y-4 print:hidden">
          <DiagnosticCard s={s} />

          <PricingEngine
            survey={s}
            pricing={draft.pricing}
            onChange={(pricing) => setDraft({ ...draft, pricing })}
          />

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
            <Tabs value={docTab} onValueChange={setDocTab}>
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