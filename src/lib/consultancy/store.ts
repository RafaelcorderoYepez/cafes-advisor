import { useCallback, useEffect, useState } from "react";
import {
  defaultConsultant,
  type ConsultantData,
  type Estado,
  type LeadRecord,
  type SurveyData,
} from "./model";
import { submitLead } from "@/lib/lead-sync";

const KEY = "ctc.leads.v1";
const AUTH_KEY = "ctc.auth.v1";

export const DEMO_EMAIL = "consultor@techconsultoria.cl";
export const DEMO_PASSWORD = "consultor2026";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function read(): LeadRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LeadRecord[]) : [];
  } catch {
    return [];
  }
}

function write(leads: LeadRecord[]) {
  window.localStorage.setItem(KEY, JSON.stringify(leads));
  emit();
}

export function addLead(survey: SurveyData) {
  const lead: LeadRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    estado: "nuevo",
    survey,
    consultant: structuredClone(defaultConsultant),
  };
  write([lead, ...read()]);
  submitLead({
    sector: "cafes_restaurantes",
    source: "cafes-advisor",
    contact_name: survey.contactName,
    company_name: survey.businessName,
    email: survey.contactEmail,
    phone: survey.contactPhone,
    wants_website: survey.webScope,
    wants_automation: survey.automationScope,
    answers: survey,
  });
  return lead;
}

export function updateLead(id: string, patch: { consultant?: ConsultantData; estado?: Estado }) {
  write(read().map((l) => (l.id === id ? { ...l, ...patch } : l)));
}

export function useLeads() {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  useEffect(() => {
    const sync = () => setLeads(read());
    sync();
    listeners.add(sync);
    window.addEventListener("storage", sync);
    return () => {
      listeners.delete(sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return leads;
}

export function useAuth() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    setAuthed(window.sessionStorage.getItem(AUTH_KEY) === "1");
  }, []);

  const login = useCallback((email: string, password: string) => {
    const ok = email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
    if (ok) {
      window.sessionStorage.setItem(AUTH_KEY, "1");
      setAuthed(true);
    }
    return ok;
  }, []);

  const logout = useCallback(() => {
    window.sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
  }, []);

  return { authed, login, logout };
}