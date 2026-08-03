# Gastronomic Growth Engine

Create a full-stack production-ready web application in React with TypeScript, Tailwind CSS, Lucide icons, and Shadcn UI components for a Tech Consultancy Generator aimed at Cafés and Restaurants in Santiago, Chile.

### APP ARCHITECTURE & NAVIGATION

The app has two access modes:

1. Client Flow (Public Portal): Multi-step assessment survey to request a diagnosis & commercial proposal.

2. Admin / Consultant Flow: Protected by email/password login, featuring a dashboard, analytics, and an interactive proposal editor with markdown export.

---

### 1. PUBLIC CLIENT PORTAL

#### Header:

- Left: Title "Consultoría Tecnológica", Subtitle "Para Cafés y Restaurantes".

- Right: Button "Admin" (navigates/opens Admin Login Modal).

#### Multi-step Survey (Steps 1 to 6):

Includes progress indicators and step labels.

- **Step 1: Contact Information**

  - Contact Name (`text`)

  - Contact Email (`email`)

  - Contact Phone (`tel`)

- **Step 2: Business Details**

  - Business Name (`text`)

  - Legal Name / Razón Social (`text`)

  - Address (`text`)

  - Phone (`tel`)

  - Business Hours (`text`)

  - Target Audience (`multi-select badges`): Executive/Corporate, Family & Kids, Young Adults/Students, Gourmet/Foodies, Delivery/Takeaway, Tourists.

  - Scope Switch Card:

    - Icon: `Globe`

    - Title: "Solicitar sitio web"

    - Subtitle: "Sitio corporativo completo con páginas core, Google Maps, WhatsApp, formulario, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales."

    - Toggle: Active by default (`true`). *If set to false, steps 3, 4, and 5 are hidden and user goes directly to Step 6.*

- **Step 3: Digital Presence** *(Only visible if Web Scope Toggle is ON)*

  - Has Own Domain? (`Radio`: Yes / No) -> If Yes, show text input "Current Domain URL".

  - Company Email (`email`)

  - Brand Tone (`Single Select`): "Tradicional / Formal", "Moderno / Cercano", "Cálido / Familiar".

  - Color Palette Preference (`text input`, hint: "Azul y Gris" or "Tono Tierra y Verde Pastel").

- **Step 4: Culinary Specialties** *(Only visible if Web Scope Toggle is ON)*

  - Checkbox grid / Multi-select: Specialty Coffee & Bakery, Restobar & Author Cocktails, Gourmet Fast Food, Vegan & Healthy, International Cuisine, Traditional Chilean.

- **Step 5: Advanced Web Features** *(Only visible if Web Scope Toggle is ON)*

  - Add-ons (`multi-select`): Digital QR Menu, Table Reservation System, Commission-free Takeaway System, Digital Loyalty Program, Bilingual Menu.

  - Payment Gateways (`multi-select`): Flow, Webpay Plus (Transbank), Mercado Pago, Transbank POS Direct.

  - AI Modules (`multi-select`): AI WhatsApp Sommelier/Waiter Chatbot, AI Review Generator (Google/TripAdvisor), AI Inventory/Demand Forecasting, AI Menu Creation Assistant.

- **Step 6: Operational Automation (Automation Blueprint)**

  - Scope Switch Card:

    - Icon: `Cpu` / `Zap`

    - Title: "Solicitar Automatización Operativa"

    - Subtitle: "Diagnóstico de cuellos de botella y roadmap modular por fases: SII, Fintoc/Belvo, ERP, Previred, OCR."

    - Toggle: Enable/Disable Operational Automation.

  - If Active, display Checkbox multi-select for Operational Processes:

    - Emisión Automática de Boletas Electrónicas SII

    - Conciliación Bancaria Automática (Fintoc + Transbank/MercadoPago)

    - Recepción OCR Automática de Facturas de Proveedores

    - Control Digital de Inventarios y Mermas por Receta

    - Gestión Automatizada de Turnos y Nómina (Previred)

#### Global Action Buttons for Survey:

- Back Button (Steps 2 to 6)

- Next Button (Steps 1 to 5)

- Submit Button "Solicitar diagnóstico y propuesta" (Step 6 only).

#### Submission Success Modal:

When clicking Submit on Step 6, open a Modal:

- Success Check Icon (Green)

- Title: "Diagnóstico recibido"

- Detail: "Hemos recibido su solicitud. Un consultor revisará sus respuestas y le enviará una propuesta personalizada por email en las próximas 48 horas hábiles."

- Button: "Volver" (resets state and returns to Step 1).

#### Universal Footer Notice (on every survey step):

"Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros."

---

### 2. ADMIN / CONSULTANT PANEL

#### Authentication:

- Modal or dedicated route with Email & Password fields + Login button.

#### Admin Header:

- Left: Title "Panel Consultor", Subtitle "Revisión de diagnósticos".

- Right: Button "Volver a Web Client" or "Cerrar Sesión".

#### Admin Dashboard View:

1. Analytics Cards Header:

   - Card 1: Total Leads (count)

   - Card 2: Nuevos (count)

   - Card 3: Propuestas enviadas (count)

2. Requests Data Table with columns:

   - Empresa (Business Name)

   - Contacto (Name & Email)

   - Estado (Badge: Nuevo, En Revisión, Enviado)

   - Acción: "Revisar" button leading to Request Detail View.

---

### 3. REQUEST DETAIL VIEW (Interactive Consultant Workspace)

#### Detail Header:

- Left: Back arrow to leads list + Title "Restaurante: [Business Name]", Subtitle "[Contact Name] - [Email]".

- Right Actions:

  - "Guardar" (Saves consultant edits)

  - "Descargar PDF" (Triggers browser print to PDF for active tab view)

  - "Aprobar y enviar propuesta por email" (Opens `mailto:` link populated with client email, subject, and proposal summary body).

#### Two-Column Main Layout:

##### LEFT COLUMN (35% Width) - Inputs & Pricing Engine:

1. **Diagnóstico Quick Summary**: Badges for selected web scope, payment gateways, AI modules, and automation tasks.

2. **Motor de Precios (Interactive Cost Calculator)**:

   - Base Website Fee (CLP)

   - Add-ons Cost Breakdown (editable numbers)

   - Automation Implementation Fee (editable numbers)

   - Monthly Retainer / SLA Fee (editable numbers)

   - Calculated Total Investment (Subtotal + IVA 19% + Total CLP).

3. **Notas y Condiciones (Form fields saved to proposal)**:

   - Términos de pago (e.g., "50% pie, 50% contra entrega")

   - Observaciones del consultor (Textarea for custom notes).

##### RIGHT COLUMN (65% Width) - Tabbed Content Viewer:

- **Tab 1: Website PRD (`.md` preview)**

  - Formatted view of Product Requirement Document detailing Web specifications, target audience, brand tone, colors, chosen add-ons, payment gateways, and AI modules.

  - Top button: "Copiar PRD (.md)"

- **Tab 2: Automation Blueprint (`.md` preview)**

  - Formatted view of automation strategy detailing selected workflows (SII, Fintoc, OCR, Inventory, Previred) with architecture and phased implementation steps.

  - Top button: "Copiar Blueprint (.md)"

- **Tab 3: Propuesta Comercial (Rich Document / Preview)**

  - Structure:

    1. Header: "PROPUESTA COMERCIAL" + Client Contact Data + Validity Date (15 days).

    2. Resumen Ejecutivo & Objetivo del Negocio.

    3. Alcance Web (if selected): Core pages (Home, About Us, Services, Blog/SEO, Contact, Maps, WCAG 2.1 AA Accessibility Widget), Specialties, Add-ons, Payment Gateways.

    4. Alcance Automatización (if selected): Detailed workflows.

    5. Inversión (Dynamic table pulled from the Pricing Engine).

    6. Cumplimiento Regulatorio y Accesibilidad:

       - Protección de Datos: Ley 19.628 / Ley 21.719, Ley 19.799 (Firma Electrónica), Normativa SII (DTE & Certificado .pfx).

       - Estándar WCAG 2.1 AA: Dynamic font scaling, high contrast, gray scale, readable font (OpenDyslexic), keyboard navigation, screen reader ARIA.

    7. Plan de Trabajo (Sprint Roadmap Table):

       - S1 (W1-2): Discovery, Brand Book & Architecture.

       - S2 (W3-4): Core Web + Maps + WCAG 2.1 AA Widget.

       - S3 (W5-6): Payment Gateways + AI Modules + QA + Go-Live.

    8. SLA y Mantenimiento: 99.5% uptime, P1 response < 4h, Maintenance window Sunday 02:00-05:00 Chilean Time.

    9. Supuestos y Exclusiones.

    10. Observaciones del Consultor (from Left Column).

    11. Aceptación y Firma (2-Column Signature Box: Cliente / Consultor).

    12. Footer Notice: "Documento confidencial. Su contenido no debe reproducirse sin autorización expresa."

  - Top button: "Copiar Propuesta (.md)"

---

### DESIGN & UX GUIDELINES

- Styling: Modern Chilean Tech-Consultancy aesthetic. Clean typography, slate/zinc dark headers with warm copper/amber accents for hospitality vibe.

- Responsive design with smooth tab switching and step transitions.

- Store state locally or in memory so admin can test mock leads created through the survey.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://cafes-advisor.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1c6fa4b2-8f41-47f8-8388-629e3e8de7a5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
