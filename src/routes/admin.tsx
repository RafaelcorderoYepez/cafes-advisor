import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut, Lock, Store, UtensilsCrossed } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { DEMO_EMAIL, DEMO_PASSWORD, useAuth, useLeads } from "@/lib/consultancy/store";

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

function LoginCard({ onLogin }: { onLogin: (e: string, p: string) => boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Lock className="size-5" />
          </div>
          <CardTitle className="font-display text-xl">Acceso Consultor</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!onLogin(email, password)) toast.error("Credenciales inválidas");
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Ingresar
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Demo: {DEMO_EMAIL} / {DEMO_PASSWORD}
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminPage() {
  const navigate = useNavigate();
  const { authed, login, logout } = useAuth();
  const leads = useLeads();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = useMemo(() => leads.find((l) => l.id === selectedId) ?? null, [leads, selectedId]);

  if (!authed) return <LoginCard onLogin={login} />;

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