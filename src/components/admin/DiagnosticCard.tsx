import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { specialtyCategory, type SurveyData } from "@/lib/consultancy/model";

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">
        {n} · {title}
      </p>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 text-sm">
      <span className="shrink-0 text-xs text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value?.trim() ? value : "—"}</span>
    </div>
  );
}

function Chips({ items, empty = "Sin selección" }: { items: string[]; empty?: string }) {
  if (!items.length) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((i) => (
        <Badge key={i} variant="secondary" className="font-normal">
          {i}
        </Badge>
      ))}
    </div>
  );
}

export function DiagnosticCard({ s }: { s: SurveyData }) {
  const grouped = s.specialties.reduce<Record<string, string[]>>((acc, sp) => {
    const cat = specialtyCategory(sp);
    (acc[cat] ??= []).push(sp);
    return acc;
  }, {});

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Diagnóstico del Cliente</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Section n="1.1" title="Contacto">
          <div className="space-y-1.5 rounded-xl bg-secondary/60 p-3">
            <Row label="Nombre" value={s.contactName} />
            <Row label="Email" value={s.contactEmail} />
            <Row label="Teléfono" value={s.contactPhone} />
          </div>
        </Section>

        <Section n="1.2" title="Negocio">
          <div className="space-y-1.5 rounded-xl bg-secondary/60 p-3">
            <Row label="Firma / Razón social" value={s.legalName || s.businessName} />
            <Row label="Dirección" value={s.address} />
            <Row label="Teléfono empresa" value={s.phone} />
            <Row label="Horario" value={s.hours} />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs text-muted-foreground">Público objetivo</p>
            <Chips items={s.audience} />
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Propuesta de valor</p>
            <p className="text-sm leading-relaxed">
              {s.valueProp?.trim() ||
                `${s.businessName || "El negocio"} busca digitalizar su operación${
                  s.brandTone ? ` con un tono ${s.brandTone.toLowerCase()}` : ""
                }${s.audience.length ? `, enfocado en ${s.audience.join(", ").toLowerCase()}` : ""}.`}
            </p>
          </div>
        </Section>

        {s.webScope && (
          <Section n="1.3" title="Sitio web & Branding">
            <div className="space-y-1.5 rounded-xl bg-secondary/60 p-3">
              <Row
                label="Dominio actual"
                value={s.hasDomain === "si" ? `Sí — ${s.domainUrl || "por confirmar"}` : "No — se gestiona registro .cl"}
              />
              <Row label="Correo corporativo" value={s.companyEmail} />
              <Row label="Tono de marca" value={s.brandTone} />
              <Row label="Paleta / colores" value={s.palette} />
            </div>
          </Section>
        )}

        <Separator />

        <Section n="2" title="Especialidades por categoría">
          {Object.keys(grouped).length ? (
            <div className="space-y-2.5">
              {Object.entries(grouped).map(([cat, items]) => (
                <div key={cat} className="space-y-1.5">
                  <p className="text-xs font-semibold">{cat}</p>
                  <Chips items={items} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Sin especialidades seleccionadas.</p>
          )}
        </Section>

        <Separator />

        <Section n="3" title="Cuellos de botella y automatización">
          {s.automationScope && s.processes.length ? (
            <ul className="space-y-1.5">
              {s.processes.map((p) => (
                <li key={p} className="flex gap-2 text-sm">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Sin alcance de automatización.</p>
          )}
        </Section>

        <Separator />

        <Section n="4" title="Features / Pagos / IA">
          <div className="space-y-2.5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold">Add-ons web</p>
              <Chips items={s.addons} />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold">Pasarelas de pago</p>
              <Chips items={s.gateways} />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold">Módulos de IA</p>
              <Chips items={s.aiModules} />
            </div>
          </div>
        </Section>
      </CardContent>
    </Card>
  );
}
