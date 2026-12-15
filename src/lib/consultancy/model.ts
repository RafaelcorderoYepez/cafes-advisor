import { splitOthers } from "@/components/survey-kit";
export type Estado = "nuevo" | "revision" | "enviado";

export interface Pricing {
  baseWeb: number;
  addons: number;
  automation: number;
  retainer: number;
  /** Tarifas unitarias del motor de precios */
  rates?: Rates;
  /** Overrides manuales por línea (id de línea -> monto final) */
  overrides?: Record<string, number>;
  /** Descuento aplicado en % */
  discountPct?: number;
  /** Retainer mensual como % del total del proyecto */
  retainerPct?: number;
}

export interface Rates {
  web: number;
  specialty: number;
  automation: number;
  ai: number;
  gateway: number;
  feature: number;
  /** Por cada ítem "Otros" marcado (opcional: pricing antiguo no lo trae). */
  other: number;
}

export const defaultRates: Rates = {
  web: 1290000,
  specialty: 120000,
  automation: 330000,
  ai: 420000,
  gateway: 180000,
  feature: 160000,
  other: 500000,
};

export interface ConsultantData {
  pricing: Pricing;
  paymentTerms: string;
  notes: string;
}

export interface SurveyData {
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  businessName: string;
  legalName: string;
  address: string;
  phone: string;
  hours: string;
  audience: string[];
  /** Propuesta de valor / concepto del negocio (entra al PRD del sitio). */
  valueProp?: string;
  webScope: boolean;
  hasDomain: "si" | "no";
  domainUrl: string;
  companyEmail: string;
  brandTone: string;
  palette: string;
  specialties: string[];
  addons: string[];
  gateways: string[];
  aiModules: string[];
  automationScope: boolean;
  processes: string[];
}

export interface LeadRecord {
  id: string;
  createdAt: string;
  estado: Estado;
  survey: SurveyData;
  consultant: ConsultantData;
}

export const emptySurvey: SurveyData = {
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  businessName: "",
  legalName: "",
  address: "",
  phone: "",
  hours: "Lun a Vie 09:00–20:00 · Sáb 10:00–14:00",
  valueProp: "",
  audience: [],
  webScope: true,
  hasDomain: "no",
  domainUrl: "",
  companyEmail: "",
  brandTone: "",
  palette: "",
  specialties: [],
  addons: [],
  gateways: [],
  aiModules: [],
  automationScope: false,
  processes: [],
};

export const defaultConsultant: ConsultantData = {
  pricing: {
    baseWeb: 1290000,
    addons: 480000,
    automation: 1650000,
    retainer: 180000,
    rates: { ...defaultRates },
    overrides: {},
    discountPct: 0,
    retainerPct: 5,
  },
  paymentTerms: "50% pie a la firma, 50% contra entrega y go-live.",
  notes: "",
};

export const AUDIENCE = [
  "Ejecutivo / Corporativo",
  "Familias y Niños",
  "Jóvenes / Estudiantes",
  "Gourmet / Foodies",
  "Delivery / Takeaway",
  "Turistas",
];

export const BRAND_TONES = ["Tradicional / Formal", "Moderno / Cercano", "Técnico / Experto", "Cálido / Consultivo"];

export const SPECIALTIES = [
  "Café de especialidad y panadería",
  "Restobar y coctelería de autor",
  "Comida rápida gourmet",
  "Vegano y saludable",
  "Cocina internacional",
  "Cocina chilena tradicional",
];

export const SPECIALTY_CATEGORIES: Record<string, string[]> = {
  "Cafetería y Pastelería": ["Café de especialidad y panadería"],
  "Bar y Coctelería": ["Restobar y coctelería de autor"],
  "Comida Rápida": ["Comida rápida gourmet"],
  "Saludable y Plant-Based": ["Vegano y saludable"],
  "Cocina Internacional": ["Cocina internacional"],
  "Cocina Chilena": ["Cocina chilena tradicional"],
};

export const specialtyCategory = (s: string) =>
  Object.keys(SPECIALTY_CATEGORIES).find((c) => (SPECIALTY_CATEGORIES[c] ?? []).includes(s)) ?? "Otras especialidades";

export const ADDONS = [
  "Carta digital QR",
  "Sistema de reservas de mesas",
  "Takeaway sin comisiones",
  "Programa de fidelización digital",
  "Carta bilingüe",
];

export const GATEWAYS = [
  "Flow",
  "Webpay Plus (Transbank)",
  "Mercado Pago",
  "Transbank POS Directo",
];

export const AI_MODULES = [
  "Chatbot WhatsApp Sommelier/Garzón IA",
  "Generador IA de reseñas (Google/TripAdvisor)",
  "IA de inventario y pronóstico de demanda",
  "Asistente IA de creación de cartas",
];

export const PROCESSES = [
  "Emisión automática de boletas electrónicas SII",
  "Conciliación bancaria automática (Fintoc + Transbank/MercadoPago)",
  "Recepción OCR automática de facturas de proveedores",
  "Control digital de inventarios y mermas por receta",
  "Gestión automatizada de turnos y nómina (Previred)",
];

export const ESTADO_LABEL: Record<Estado, string> = {
  nuevo: "Nuevo",
  revision: "En Revisión",
  enviado: "Enviado",
};

export const CLP = (n: number) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(
    Number.isFinite(n) ? n : 0,
  );

export function totals(p: Pricing) {
  const subtotal = (p.baseWeb || 0) + (p.addons || 0) + (p.automation || 0) + (p.retainer || 0);
  const iva = Math.round(subtotal * 0.19);
  return { subtotal, iva, total: subtotal + iva };
}

export interface QuoteLine {
  /** id del rubro (clave de Rates) o `other:<categoría>:<n>` para un ítem "Otros". */
  id: string;
  label: string;
  detail: string;
  qty: number;
  amount: number;
  computed: number;
  overridden: boolean;
}

/** Calcula el desglose del motor de precios a partir del diagnóstico. */
export function computeQuote(survey: SurveyData, pricing: Pricing) {
  const r = { ...defaultRates, ...(pricing.rates ?? {}) };
  const o = pricing.overrides ?? {};
  const web = survey.webScope;

  const spec = splitOthers(survey.specialties).regular;
  const procs = splitOthers(survey.processes).regular;
  const ai = splitOthers(survey.aiModules).regular;
  const gw = splitOthers(survey.gateways).regular;
  const feat = splitOthers(survey.addons).regular;
  const raw: Array<Omit<QuoteLine, "amount" | "computed" | "overridden">> = [
    { id: "web", label: "Base sitio web", detail: web ? "Páginas core + WCAG 2.1 AA" : "Sin alcance web", qty: web ? 1 : 0 },
    { id: "specialty", label: "Por especialidad / contenido", detail: "Fichas y contenido gastronómico", qty: web ? spec.length : 0 },
    { id: "automation", label: "Por automatización", detail: "Procesos operativos", qty: survey.automationScope ? procs.length : 0 },
    { id: "ai", label: "Por módulo de IA", detail: "Módulos inteligentes", qty: ai.length },
    { id: "gateway", label: "Pasarela de pagos", detail: "Integración y pruebas", qty: gw.length },
    { id: "feature", label: "Por feature / add-on web", detail: "Funcionalidades adicionales", qty: feat.length },
  ];
  /** Cada "Otros" marcado es una línea aparte (precio base = tarifa "other", editable por línea). */
  const otherCats: Array<[string, string[], boolean]> = [
    ["especialidad", survey.specialties, web],
    ["automatización", survey.processes, survey.automationScope],
    ["módulo IA", survey.aiModules, true],
    ["pasarela de pago", survey.gateways, true],
    ["add-on", survey.addons, true],
  ];
  otherCats.forEach(([cat, list, on]) => {
    if (!on) return;
    splitOthers(list).others.forEach((t, i) =>
      raw.push({ id: `other:${cat}:${i}`, label: `Otros (${cat}): ${t || "sin especificar"}`, detail: "Ítem no contemplado", qty: 1 }),
    );
  });

  const lines: QuoteLine[] = raw.map((l) => {
    const rate = l.id.startsWith("other:") ? r.other : r[l.id as keyof Rates];
    const computed = l.qty * (rate || 0);
    const ov = o[l.id];
    const overridden = typeof ov === "number";
    return { ...l, computed, overridden, amount: overridden ? ov : computed };
  });

  const gross = lines.reduce((a, l) => a + l.amount, 0);
  const discountPct = pricing.discountPct ?? 0;
  const discount = Math.round((gross * discountPct) / 100);
  const subtotal = gross - discount;
  const iva = Math.round(subtotal * 0.19);
  const total = subtotal + iva;
  const retainerPct = pricing.retainerPct ?? 0;
  const retainer = Math.round((subtotal * retainerPct) / 100);

  return { rates: r, lines, gross, discountPct, discount, subtotal, iva, total, retainerPct, retainer };
}