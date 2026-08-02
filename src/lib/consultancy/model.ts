export type Estado = "nuevo" | "revision" | "enviado";

export interface Pricing {
  baseWeb: number;
  addons: number;
  automation: number;
  retainer: number;
}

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
  hours: "",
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
  pricing: { baseWeb: 1290000, addons: 480000, automation: 1650000, retainer: 180000 },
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

export const BRAND_TONES = ["Tradicional / Formal", "Moderno / Cercano", "Cálido / Familiar"];

export const SPECIALTIES = [
  "Café de especialidad y panadería",
  "Restobar y coctelería de autor",
  "Comida rápida gourmet",
  "Vegano y saludable",
  "Cocina internacional",
  "Cocina chilena tradicional",
];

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