import { CLP, totals, type LeadRecord } from "./model";

const list = (items: string[]) => (items.length ? items.map((i) => `- ${i}`).join("\n") : "- (no seleccionado)");

export function buildPRD(lead: LeadRecord) {
  const s = lead.survey;
  if (!s.webScope) return `# PRD Sitio Web\n\nEl cliente **no** solicitó alcance web en este diagnóstico.`;
  return `# PRD — Sitio Web ${s.businessName}

**Razón social:** ${s.legalName || "—"}
**Dirección:** ${s.address || "—"} · **Teléfono:** ${s.phone || "—"}
**Horario:** ${s.hours || "—"}
**Propuesta de valor / concepto:** ${s.valueProp?.trim() || "—"}
**Dominio:** ${s.hasDomain === "si" ? s.domainUrl || "por confirmar" : "sin dominio, se gestiona registro .cl"}
**Email corporativo:** ${s.companyEmail || "—"}

## 1. Objetivo
Construir un sitio corporativo de alto rendimiento para ${s.businessName}, orientado a conversión (reservas, pedidos y visitas), con cumplimiento WCAG 2.1 AA y Ley 19.628.

## 2. Público objetivo
${list(s.audience)}

## 3. Identidad
- **Tono de marca:** ${s.brandTone || "—"}
- **Paleta preferida:** ${s.palette || "—"}

## 4. Especialidades culinarias
${list(s.specialties)}

## 5. Páginas core
- Home con hero y llamados a la acción
- Nosotros / Historia
- Servicios y carta
- Blog / SEO local Santiago
- Contacto con formulario validado + Google Maps + WhatsApp
- Widget de accesibilidad WCAG 2.1 AA

## 6. Add-ons seleccionados
${list(s.addons)}

## 7. Pasarelas de pago
${list(s.gateways)}

## 8. Módulos de IA
${list(s.aiModules)}

## 9. Requisitos no funcionales
- Core Web Vitals en verde (LCP < 2.5s)
- SEO técnico: sitemap, schema.org Restaurant, Open Graph
- Hosting con SSL y respaldos diarios
- Analítica de conversiones
`;
}

export function buildBlueprint(lead: LeadRecord) {
  const s = lead.survey;
  if (!s.automationScope) return `# Automation Blueprint\n\nEl cliente **no** solicitó automatización operativa.`;
  return `# Automation Blueprint — ${s.businessName}

## 1. Diagnóstico de cuellos de botella
Procesos manuales identificados en operación diaria del local, con foco en tiempos administrativos y errores de digitación.

## 2. Procesos a automatizar
${list(s.processes)}

## 3. Arquitectura propuesta
- **Capa de integración:** orquestador de flujos con colas y reintentos idempotentes.
- **SII:** emisión DTE con certificado digital .pfx, folios CAF y contingencia offline.
- **Bancos y pagos:** Fintoc/Belvo para cartolas + conciliación contra liquidaciones Transbank y Mercado Pago.
- **OCR de facturas:** extracción de RUT, folio, neto, IVA y total con validación humana por excepción.
- **Inventario:** descuento por receta (BOM) y control de mermas.
- **Personas:** turnos, asistencia y archivo Previred.

## 4. Implementación por fases
| Fase | Duración | Entregable |
| --- | --- | --- |
| F1 | Semanas 1-2 | Levantamiento, accesos, ambiente y certificado SII |
| F2 | Semanas 3-5 | Automatizaciones core y pruebas en paralelo |
| F3 | Semanas 6-7 | Conciliación, tableros y capacitación |
| F4 | Semana 8 | Marcha blanca y traspaso operativo |

## 5. KPIs
- Reducción de horas administrativas mensuales
- % de documentos conciliados automáticamente
- Diferencias de inventario por período
`;
}

export function buildProposal(lead: LeadRecord) {
  const s = lead.survey;
  const c = lead.consultant;
  const t = totals(c.pricing);
  const validity = new Date(Date.now() + 15 * 864e5).toLocaleDateString("es-CL");

  return `# PROPUESTA COMERCIAL

**Cliente:** ${s.businessName} (${s.legalName || "—"})
**Contacto:** ${s.contactName} · ${s.contactEmail} · ${s.contactPhone}
**Validez de la oferta:** ${validity} (15 días corridos)

## 1. Resumen ejecutivo
Propuesta de transformación digital para ${s.businessName}, orientada a aumentar ventas directas, profesionalizar la presencia digital y reducir carga administrativa mediante automatización operativa.

## 2. Alcance web
${
  s.webScope
    ? `Páginas core: Home, Nosotros, Servicios, Blog/SEO, Contacto, Google Maps y widget de accesibilidad WCAG 2.1 AA.

**Especialidades:**
${list(s.specialties)}

**Add-ons:**
${list(s.addons)}

**Pasarelas de pago:**
${list(s.gateways)}

**Módulos IA:**
${list(s.aiModules)}`
    : "No incluido en esta propuesta."
}

## 3. Alcance automatización
${s.automationScope ? list(s.processes) : "No incluido en esta propuesta."}

## 4. Inversión
| Ítem | Valor |
| --- | --- |
| Sitio web base | ${CLP(c.pricing.baseWeb)} |
| Add-ons y módulos | ${CLP(c.pricing.addons)} |
| Implementación automatización | ${CLP(c.pricing.automation)} |
| Retainer mensual / SLA | ${CLP(c.pricing.retainer)} |
| **Subtotal** | **${CLP(t.subtotal)}** |
| IVA 19% | ${CLP(t.iva)} |
| **Total** | **${CLP(t.total)}** |

**Términos de pago:** ${c.paymentTerms}

## 5. Cumplimiento regulatorio y accesibilidad
- Protección de datos: Ley 19.628 y Ley 21.719.
- Ley 19.799 sobre firma electrónica.
- Normativa SII: documentos tributarios electrónicos y certificado digital .pfx.
- WCAG 2.1 AA: escalado dinámico de tipografía, alto contraste, escala de grises, tipografía legible (OpenDyslexic), navegación por teclado y ARIA para lectores de pantalla.

## 6. Plan de trabajo
| Sprint | Semanas | Entregables |
| --- | --- | --- |
| S1 | 1-2 | Discovery, brand book y arquitectura |
| S2 | 3-4 | Web core + Google Maps + widget WCAG 2.1 AA |
| S3 | 5-6 | Pasarelas de pago + módulos IA + QA + go-live |

## 7. SLA y mantenimiento
- Disponibilidad 99,5% mensual.
- Respuesta a incidentes P1 en menos de 4 horas.
- Ventana de mantenimiento: domingos 02:00 a 05:00 hora de Chile.

## 8. Supuestos y exclusiones
- El cliente entrega contenidos, fotografías y accesos en los plazos acordados.
- No incluye licencias de terceros, pauta publicitaria ni producción audiovisual.
- Comisiones de pasarelas de pago son cobradas directamente por cada proveedor.

## 9. Observaciones del consultor
${c.notes || "Sin observaciones adicionales."}

## 10. Aceptación y firma
| Cliente | Consultor |
| --- | --- |
| ${s.contactName || "____________"} | ____________ |
| Firma: ____________ | Firma: ____________ |

---
*Documento confidencial. Su contenido no debe reproducirse sin autorización expresa.*
`;
}