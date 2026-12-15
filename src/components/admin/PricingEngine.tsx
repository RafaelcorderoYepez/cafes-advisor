import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { CLP, computeQuote, type Pricing, type Rates, type SurveyData } from "@/lib/consultancy/model";

export function PricingEngine({
  survey,
  pricing,
  onChange,
}: {
  survey: SurveyData;
  pricing: Pricing;
  onChange: (p: Pricing) => void;
}) {
  const q = computeQuote(survey, pricing);
  const otherCount = q.lines.filter((l) => l.id.startsWith("other:")).length;
  /** Tarifas editables: una por rubro, más una común para los ítems "Otros". */
  const rateLines: Array<{ id: string; rateId: keyof Rates; label: string; qty: number }> = [
    ...q.lines.filter((l) => !l.id.startsWith("other:")).map((l) => ({ id: l.id, rateId: l.id as keyof Rates, label: l.label, qty: l.qty })),
    ...(otherCount ? [{ id: "other", rateId: "other" as keyof Rates, label: "Por ítem «Otros»", qty: otherCount }] : []),
  ];

  const setRate = (id: keyof Rates, n: number) =>
    onChange({ ...pricing, rates: { ...q.rates, [id]: Number.isFinite(n) ? n : 0 } });

  const setOverride = (id: string, raw: string) => {
    const next = { ...(pricing.overrides ?? {}) };
    if (raw === "") delete next[id];
    else next[id] = Number(raw) || 0;
    onChange({ ...pricing, overrides: next });
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Motor de Precios</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          {rateLines.map((l) => (
            <div key={l.id} className="space-y-1">
              <Label className="text-[11px] font-medium leading-tight text-muted-foreground">{l.label}</Label>
              <Input
                type="number"
                value={q.rates[l.rateId]}
                onChange={(e) => setRate(l.rateId, Number(e.target.value))}
                className="h-9"
              />
              <p className="text-[11px] text-muted-foreground">
                {l.qty} × {CLP(q.rates[l.rateId])}
              </p>
            </div>
          ))}
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <Label className="text-xs text-muted-foreground">Descuento aplicado</Label>
              <span className="font-semibold text-primary">{q.discountPct}%</span>
            </div>
            <Slider
              value={[q.discountPct]}
              min={0}
              max={40}
              step={1}
              onValueChange={([v]) => onChange({ ...pricing, discountPct: v ?? 0 })}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <Label className="text-xs text-muted-foreground">Retainer mensual</Label>
              <span className="font-semibold text-primary">{q.retainerPct}%</span>
            </div>
            <Slider
              value={[q.retainerPct]}
              min={0}
              max={20}
              step={1}
              onValueChange={([v]) => onChange({ ...pricing, retainerPct: v ?? 0 })}
            />
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">
            Overrides por línea
          </p>
          {q.lines.map((l) => (
            <div key={l.id} className="flex items-center gap-2">
              <span className="flex-1 truncate text-xs text-muted-foreground">{l.label}</span>
              <Input
                type="number"
                className="h-8 w-32"
                placeholder={String(l.computed)}
                value={l.overridden ? l.amount : ""}
                onChange={(e) => setOverride(l.id, e.target.value)}
              />
              <span className="w-24 shrink-0 text-right text-xs font-medium">{CLP(l.amount)}</span>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 shrink-0"
                aria-label={`Restablecer ${l.label}`}
                disabled={!l.overridden}
                onClick={() => setOverride(l.id, "")}
              >
                <RotateCcw className="size-3.5" />
              </Button>
            </div>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          <div className="rounded-xl bg-secondary p-3">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Subtotal</p>
            <p className="font-display text-lg font-bold">{CLP(q.subtotal)}</p>
            {q.discount > 0 && (
              <p className="text-[11px] text-muted-foreground">Descuento −{CLP(q.discount)}</p>
            )}
          </div>
          <div className="rounded-xl bg-primary p-3 text-primary-foreground">
            <p className="text-[11px] uppercase tracking-wide opacity-80">Total proyecto</p>
            <p className="font-display text-lg font-bold">{CLP(q.total)}</p>
            <p className="text-[11px] opacity-80">IVA 19% {CLP(q.iva)}</p>
          </div>
          <div className="rounded-xl bg-secondary p-3">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Retainer mensual</p>
            <p className="font-display text-lg font-bold">{CLP(q.retainer)}</p>
            <p className="text-[11px] text-muted-foreground">{q.retainerPct}% del subtotal</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
