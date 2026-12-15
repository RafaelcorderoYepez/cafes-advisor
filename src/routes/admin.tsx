import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut, Store, UtensilsCrossed } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { RequestDetail } from "@/components/admin/RequestDetail";
import { ESTADO_LABEL } from "@/lib/consultancy/model";
import { useLeads } from "@/lib/consultancy/store";
import { ConsultantGate, signOutConsultant } from "@/lib/consultant-auth";

const title = "Panel Consultor | Consultoría Tecnológica";
const description =
  "Panel privado para revisar diagnósticos, calcular inversión y generar propuestas comerciales.";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  return (
    <ConsultantGate onExit={() => navigate({ to: "/" })}>
      <AdminContent />
    </ConsultantGate>
  );
}

function AdminContent() {
  const navigate = useNavigate();
  const logout = () => void signOutConsultant();
  const leads = useLeads();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = useMemo(() => leads.find((l) => l.id === selectedId) ?? null, [leads, selectedId]);

  const stats = {
    total: leads.length,
    nuevos: leads.filter((l) => l.estado === "nuevo").length,
    enviados: leads.filter((l) => l.estado === "enviado").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-ink text-ink-foreground print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
              <UtensilsCrossed className="size-6" />
            </span>
            <div>
              <h1 className="font-display text-lg font-bold tracking-tight sm:text-xl">Panel Consultor</h1>
              <p className="text-xs text-ink-foreground/70 sm:text-sm">Revisión de diagnósticos</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => navigate({ to: "/" })}>
              <Store className="size-4" /> Volver a Web Client
            </Button>
            <Button variant="secondary" size="sm" onClick={logout}>
              <LogOut className="size-4" /> Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {selected ? (
          <RequestDetail lead={selected} onBack={() => setSelectedId(null)} />
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Total leads", value: stats.total },
                { label: "Nuevos", value: stats.nuevos },
                { label: "Propuestas enviadas", value: stats.enviados },
              ].map((c) => (
                <Card key={c.label}>
                  <CardContent className="pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold text-primary">{c.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Solicitudes</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Empresa</TableHead>
                      <TableHead>Contacto</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Acción</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                          Aún no hay diagnósticos recibidos.
                        </TableCell>
                      </TableRow>
                    )}
                    {leads.map((l) => (
                      <TableRow key={l.id}>
                        <TableCell className="font-medium">{l.survey.businessName || "—"}</TableCell>
                        <TableCell>
                          <div className="text-sm">{l.survey.contactName}</div>
                          <div className="text-xs text-muted-foreground">{l.survey.contactEmail}</div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              l.estado === "enviado"
                                ? "default"
                                : l.estado === "revision"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {ESTADO_LABEL[l.estado]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button size="sm" variant="outline" onClick={() => setSelectedId(l.id)}>
                            Revisar
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}