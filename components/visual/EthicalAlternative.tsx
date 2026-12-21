"use client";

import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { PhoneShell, tx } from "./Helpers";

type L = string | { en: string; es: string };
const l = (en: string, es: string) => ({ en, es });
const pick = (value: L, locale: Locale) => (typeof value === "string" ? value : locale === "es" ? value.es : value.en);

type State = "on" | "off" | "checked" | "unchecked";

type Row = {
  label: L;
  value?: L;
  detail?: L;
  state?: State;
};

type BaseSpec = {
  badge?: L;
  title: L;
  cue: L;
};

type DialogSpec = BaseSpec & {
  kind: "dialog";
  body?: L;
  field?: { label: L; value: L };
  rows?: Row[];
  primary: L;
  secondary?: L;
};

type PlansSpec = BaseSpec & {
  kind: "plans";
  plans: { name: L; price: L; cadence?: L; features: L[] }[];
};

type ReceiptSpec = BaseSpec & {
  kind: "receipt";
  rows: Row[];
  optIns?: Row[];
  total: { label: L; value: L };
  primary: L;
  secondary?: L;
};

type SettingsSpec = BaseSpec & {
  kind: "settings";
  subtitle?: L;
  rows: Row[];
  actions: { label: L; detail?: L }[];
};

type PhoneSpec = BaseSpec & {
  kind: "phone";
  body?: L;
  rows?: Row[];
  actions: { label: L; primary?: boolean }[];
};

type ConsentSpec = BaseSpec & {
  kind: "consent";
  body?: L;
  toggles?: Row[];
  equal?: [L, L];
  extra?: L;
};

type MediaSpec = BaseSpec & {
  kind: "media";
  meta?: L;
  body?: L;
  action?: L;
};

type FeedSpec = BaseSpec & {
  kind: "feed";
  items: { title: L; meta?: L }[];
  end: L;
  action?: L;
};

type StatsSpec = BaseSpec & {
  kind: "stats";
  stats: { value: L; label: L }[];
  body?: L;
  action?: L;
};

type Spec =
  | DialogSpec
  | PlansSpec
  | ReceiptSpec
  | SettingsSpec
  | PhoneSpec
  | ConsentSpec
  | MediaSpec
  | FeedSpec
  | StatsSpec;

const FOCUS =
  "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-emerald-400";

const specs: Record<string, Spec> = {
  "countdown-reset": {
    kind: "dialog",
    badge: l("Limited offer", "Oferta limitada"),
    title: l("20% off until 14 Dec, 23:59 CET", "20% de descuento hasta el 14 dic, 23:59 CET"),
    body: l(
      "The deadline is shown in your timezone. When it passes, the promotion actually ends.",
      "La fecha se muestra en tu zona horaria. Cuando pasa, la promoción caduca de verdad.",
    ),
    rows: [
      { label: l("Status", "Estado"), value: l("Ended", "Finalizada") },
      { label: l("Current price", "Precio actual"), value: "49€" },
    ],
    primary: l("See current price", "Ver precio actual"),
    secondary: l("Read terms", "Leer condiciones"),
    cue: l("Real deadline, timezone and effective expiry.", "Fecha real, zona horaria y caducidad efectiva."),
  },
  confirmshaming: {
    kind: "dialog",
    badge: l("Newsletter", "Newsletter"),
    title: l("Get 20% off your first order", "Consigue un 20% en tu primer pedido"),
    body: l("One email a month. Unsubscribe whenever you like.", "Un correo al mes. Cancela cuando quieras."),
    field: { label: l("Email", "Email"), value: l("you@example.com", "tu@ejemplo.com") },
    primary: l("Get 20% off", "Recibir el 20%"),
    secondary: l("No thanks", "No, gracias"),
    cue: l("A neutral decline, without guilt or commentary.", "Rechazo neutro, sin culpa ni comentarios."),
  },
  "roach-motel": {
    kind: "settings",
    badge: l("Subscription", "Suscripción"),
    title: l("Premium plan", "Plan Premium"),
    subtitle: l("9.99€/mo · renews 14 Jan 2027", "9,99 €/mes · renueva el 14 ene 2027"),
    rows: [
      { label: l("Status", "Estado"), value: l("Active", "Activa") },
      { label: l("Payment method", "Método de pago"), value: "Visa •••• 4242" },
      { label: l("Billing", "Facturación"), value: l("Monthly", "Mensual") },
    ],
    actions: [
      { label: l("Change plan", "Cambiar plan") },
      { label: l("Cancel subscription", "Cancelar suscripción"), detail: l("Same size and contrast", "Mismo tamaño y contraste") },
    ],
    cue: l("Cancelling costs the same as subscribing.", "Cancelar cuesta lo mismo que suscribirse."),
  },
  "decoy-pricing": {
    kind: "plans",
    badge: l("Monthly pricing", "Precios mensuales"),
    title: l("Choose what you actually need", "Elige según lo que necesitas"),
    plans: [
      {
        name: l("Basic", "Básico"),
        price: "5€",
        cadence: l("per month", "al mes"),
        features: [
          l("1 project", "1 proyecto"),
          l("Basic export", "Exportación básica"),
          l("Email support", "Soporte por email"),
        ],
      },
      {
        name: l("Pro", "Pro"),
        price: "19€",
        cadence: l("per month", "al mes"),
        features: [
          l("Unlimited projects", "Proyectos ilimitados"),
          l("Advanced export", "Exportación avanzada"),
          l("Priority support", "Soporte prioritario"),
        ],
      },
      {
        name: l("Team", "Equipo"),
        price: "39€",
        cadence: l("per month", "al mes"),
        features: [
          l("5 users", "5 usuarios"),
          l("Shared permissions", "Permisos compartidos"),
          l("Centralised billing", "Facturación centralizada"),
        ],
      },
    ],
    cue: l("Plans built around real needs, with no decoy.", "Planes con necesidades distintas, sin anzuelo."),
  },
  "hidden-cancellation": {
    kind: "settings",
    badge: l("Account", "Cuenta"),
    title: l("Subscription and billing", "Suscripción y facturación"),
    subtitle: l("Settings › Subscription", "Ajustes › Suscripción"),
    rows: [
      { label: l("Current plan", "Plan actual"), value: l("Premium · 9.99€/mo", "Premium · 9,99 €/mes") },
      { label: l("Next charge", "Próximo cobro"), value: l("14 Jan 2027", "14 ene 2027") },
      { label: l("Status", "Estado"), value: l("Active", "Activa") },
    ],
    actions: [
      { label: l("Change plan", "Cambiar plan") },
      { label: l("Cancel subscription", "Cancelar suscripción"), detail: l("Right here, one click", "Aquí mismo, en un clic") },
    ],
    cue: l("Cancellation visible in settings, with no maze.", "Cancelar visible en ajustes, sin laberinto."),
  },
  "forced-continuity": {
    kind: "dialog",
    badge: l("Free trial", "Prueba gratuita"),
    title: l("7 days free, then 8.99€/mo", "7 días gratis, luego 8,99 €/mes"),
    body: l(
      "Nothing is charged today. We remind you 3 days before the first charge. Cancel anytime.",
      "Hoy no se cobra nada. Te avisamos 3 días antes del primer cobro. Cancela cuando quieras.",
    ),
    rows: [
      { label: l("First charge", "Primer cobro"), value: l("21 Dec 2026", "21 dic 2026") },
      { label: l("Reminder", "Recordatorio"), value: l("18 Dec 2026", "18 dic 2026") },
    ],
    primary: l("Start trial", "Empezar prueba"),
    secondary: l("Remind me later", "Recordármelo"),
    cue: l("Dates and reminder before any charge.", "Fechas y recordatorio antes de cobrar."),
  },
  "privacy-zuckering": {
    kind: "phone",
    badge: l("Contacts", "Contactos"),
    title: l("Connect with friends?", "¿Conectar con amigos?"),
    body: l(
      "We only use your contacts to find people you choose yourself. You can continue without sharing them.",
      "Usamos tus contactos solo para encontrar personas que elijas tú. Puedes continuar sin compartirlos.",
    ),
    actions: [{ label: l("Choose contacts", "Elegir contactos") }, { label: l("Not now", "Ahora no"), primary: true }],
    cue: l("Permission in context, private by default.", "Permiso en contexto y opción privada por defecto."),
  },
  "social-proof-inflation": {
    kind: "stats",
    badge: l("Verified data", "Datos verificados"),
    title: l("Real purchases this week", "Compras reales esta semana"),
    stats: [
      { value: "1,284", label: l("verified orders", "pedidos verificados") },
      { value: l("10–16 Dec", "10–16 dic"), label: l("period", "periodo") },
      { value: "19:40 CET", label: l("updated", "actualizado") },
    ],
    body: l(
      "We only show activity we can verify. If there is not enough data, we show no figure at all.",
      "Solo mostramos actividad comprobable. Si no hay datos suficientes, no mostramos ninguna cifra.",
    ),
    cue: l("Concrete figure, date and auditable source.", "Cifra concreta, fecha y fuente auditable."),
  },
  "visual-hierarchy-manipulation": {
    kind: "consent",
    badge: l("Privacy", "Privacidad"),
    title: l("Accept cookies?", "¿Aceptas las cookies?"),
    body: l(
      "Essential cookies already work. Analytics cookies are optional.",
      "Las cookies esenciales ya funcionan. Las analíticas son opcionales.",
    ),
    equal: [l("Reject all", "Rechazar todo"), l("Accept all", "Aceptar todo")],
    extra: l("Configure preferences", "Configurar preferencias"),
    cue: l("Accept and reject share the same visual weight.", "Aceptar y rechazar con el mismo peso visual."),
  },
  "cookie-labyrinth": {
    kind: "consent",
    badge: l("Cookies", "Cookies"),
    title: l("You decide what to share", "Tú decides qué compartir"),
    body: l(
      "Reject everything in one click, or pick categories if you want to fine-tune.",
      "Puedes rechazar todo con un clic o elegir categorías si quieres afinar.",
    ),
    equal: [l("Reject all", "Rechazar todo"), l("Accept all", "Aceptar todo")],
    extra: l("Choose categories (3)", "Elegir categorías (3)"),
    cue: l("Rejecting is as easy as accepting.", "Rechazar tan fácil como aceptar."),
  },
  "infinite-scroll": {
    kind: "feed",
    badge: l("Your feed", "Tu feed"),
    title: l("12 posts · end of feed", "12 publicaciones · fin del feed"),
    items: [
      { title: l("Slow design notes", "Notas de diseño sin prisa"), meta: l("2 h ago", "hace 2 h") },
      { title: l("A walk through the archive", "Un paseo por el archivo"), meta: l("4 h ago", "hace 4 h") },
      { title: l("Five tools worth keeping", "Cinco herramientas que merecen la pena"), meta: l("Yesterday", "Ayer") },
    ],
    end: l(
      "You have reached the end. You can stop here or continue whenever you like.",
      "Has llegado al final. Puedes parar aquí o continuar cuando quieras.",
    ),
    action: l("Load more posts", "Cargar más publicaciones"),
    cue: l("Visible ending and intentional continuation.", "Final visible y continuación intencional."),
  },
  "notification-addiction": {
    kind: "phone",
    badge: l("Notifications", "Notificaciones"),
    title: l("Choose what pings you", "Elige qué te avisa"),
    body: l("Low-priority updates are bundled into a digest.", "Los avisos de baja prioridad se agrupan en un resumen."),
    rows: [
      { label: l("Direct messages", "Mensajes directos"), detail: l("Instantly", "Al instante"), state: "on" },
      { label: l("Mentions", "Menciones"), detail: l("Instantly", "Al instante"), state: "on" },
      {
        label: l("News and suggestions", "Novedades y sugerencias"),
        detail: l("Daily digest · 18:00", "Resumen diario · 18:00"),
        state: "off",
      },
    ],
    actions: [{ label: l("Save preferences", "Guardar preferencias"), primary: true }],
    cue: l("Important alerts now; the rest, bundled.", "Avisos importantes al momento; el resto, agrupado."),
  },
  "default-bias": {
    kind: "settings",
    badge: l("Privacy", "Privacidad"),
    title: l("Profile visibility", "Visibilidad del perfil"),
    subtitle: l("By default, only you.", "Por defecto, solo tú."),
    rows: [
      {
        label: l("Who can see your profile?", "¿Quién puede ver tu perfil?"),
        value: l("Only me", "Solo yo"),
        state: "checked",
      },
      {
        label: l("Share data with advertisers", "Compartir datos con anunciantes"),
        value: l("Off", "Desactivado"),
        state: "off",
      },
      {
        label: l("Personalised recommendations", "Recomendaciones personalizadas"),
        value: l("Your choice", "Tú decides"),
        state: "off",
      },
    ],
    actions: [{ label: l("Review privacy settings", "Revisar ajustes de privacidad") }],
    cue: l("Safe defaults; sensitive choices require an explicit pick.", "Por defecto protege al usuario; lo sensible exige elección."),
  },
  "preselected-options": {
    kind: "receipt",
    badge: l("Trip extras", "Extras del viaje"),
    title: l("Hotel booking", "Reserva de hotel"),
    rows: [
      { label: l("Double room · 2 nights", "Habitación doble · 2 noches"), value: "142€" },
      { label: l("Breakfast", "Desayuno"), value: l("Included", "Incluido") },
    ],
    optIns: [
      { label: l("Travel insurance (optional)", "Seguro de viaje (opcional)"), value: "18€", state: "unchecked" },
      { label: l("Airport transfer (optional)", "Traslado al aeropuerto (opcional)"), value: "24€", state: "unchecked" },
    ],
    total: { label: l("Total without extras", "Total sin extras"), value: "142€" },
    primary: l("Continue with 142€", "Continuar con 142€"),
    secondary: l("See details", "Ver detalles"),
    cue: l("Optional extras are never pre-selected.", "Extras opcionales sin preseleccionar."),
  },
  "drip-pricing": {
    kind: "receipt",
    badge: l("Full price", "Precio completo"),
    title: l("Concert tickets", "Entradas · concierto"),
    rows: [
      { label: l("2 × general admission", "2 × entrada general"), value: "60€" },
      { label: l("Booking fee", "Gastos de gestión"), value: "8€" },
      { label: l("Taxes", "Impuestos"), value: l("Included", "Incluidos") },
    ],
    total: { label: l("Total to pay", "Total a pagar"), value: "68€" },
    primary: l("Continue to payment", "Continuar al pago"),
    secondary: l("Back", "Volver"),
    cue: l("Every unavoidable cost is shown up front.", "Todos los costes obligatorios desde el principio."),
  },
  "sneak-into-basket": {
    kind: "receipt",
    badge: l("Cart", "Carrito"),
    title: l("Running Pro sneakers", "Zapatillas Running Pro"),
    rows: [{ label: l("Running Pro sneakers · Size 42", "Zapatillas Running Pro · Talla 42"), value: "89€" }],
    optIns: [
      { label: l("Gel insoles (optional)", "Plantillas de gel (opcional)"), value: "12€", state: "unchecked" },
      { label: l("Shoe protector (optional)", "Protector de calzado (opcional)"), value: "6€", state: "unchecked" },
    ],
    total: { label: l("Total", "Total"), value: "89€" },
    primary: l("Go to checkout", "Ir al pago"),
    secondary: l("Keep shopping", "Seguir comprando"),
    cue: l("Every extra needs an explicit yes.", "Cada extra requiere un sí explícito."),
  },
  "bait-and-switch": {
    kind: "dialog",
    badge: l("Download", "Descarga"),
    title: l("Desktop app v4.2", "App de escritorio v4.2"),
    body: l(
      "Installer for Windows and macOS. 84 MB. No extra software bundled.",
      "Instalador para Windows y macOS. 84 MB. Sin software adicional incluido.",
    ),
    rows: [
      { label: l("Includes", "Incluye"), value: l("App v4.2", "App v4.2") },
      { label: l("Does not include", "No incluye"), value: l("Third-party antivirus", "Antivirus de terceros") },
    ],
    primary: l("Download v4.2", "Descargar v4.2"),
    secondary: l("Release notes", "Notas de versión"),
    cue: l("The download matches what the button promises.", "Lo que descargas coincide con lo que promete el botón."),
  },
  "disguised-ads": {
    kind: "media",
    badge: l("Sponsored", "Patrocinado"),
    title: l("Pro 14 laptop", "Portátil Pro 14"),
    meta: l("Ad by Example Store · visible label", "Anuncio de Tienda Ejemplo · etiqueta visible"),
    body: l(
      "Paid content, visually separated from organic results and editorial.",
      "Contenido pagado, separado visualmente de los resultados orgánicos y editoriales.",
    ),
    action: l("View offer", "Ver oferta"),
    cue: l("Ads are labelled and distinct from editorial content.", "Publicidad etiquetada y distinguida del contenido editorial."),
  },
  nagging: {
    kind: "dialog",
    badge: l("Notifications", "Notificaciones"),
    title: l("Turn on notifications?", "¿Activar avisos?"),
    body: l(
      "We will only ping you about orders and messages. You can change this in Settings whenever you want.",
      "Solo te avisaremos de pedidos y mensajes. Puedes cambiarlo en Ajustes cuando quieras.",
    ),
    primary: l("Turn on notifications", "Activar avisos"),
    secondary: l("Not now", "Ahora no"),
    cue: l("A no is respected: no repeat prompt until you ask.", "Un no se respeta: sin repetir hasta que tú quieras."),
  },
  "trick-questions": {
    kind: "consent",
    badge: l("Preferences", "Preferencias"),
    title: l("How can we contact you?", "¿Cómo podemos contactarte?"),
    body: l("Choose each option separately.", "Elige cada opción por separado."),
    toggles: [
      { label: l("Order status", "Estado de mi pedido"), detail: l("Required", "Imprescindible"), state: "checked" },
      { label: l("Offers and news", "Ofertas y novedades"), detail: l("Optional", "Opcional"), state: "unchecked" },
      { label: l("Share data with third parties", "Compartir datos con terceros"), detail: l("Optional", "Opcional"), state: "unchecked" },
    ],
    equal: [l("Save preferences", "Guardar preferencias"), l("Cancel", "Cancelar")],
    cue: l("Positive wording and one clear control per choice.", "Redacción directa y un control claro por decisión."),
  },
  misdirection: {
    kind: "dialog",
    badge: l("Promotion", "Promoción"),
    title: l("20% off your first order", "20% en tu primera compra"),
    body: l(
      "Discount applied to the first order. Afterwards, the regular price applies.",
      "Descuento aplicado al primer pedido. Después se aplica el precio habitual.",
    ),
    rows: [
      { label: l("Regular price", "Precio habitual"), value: l("49€/year", "49€/año") },
      { label: l("Renewal", "Renovación"), value: l("Automatic, we warn you first", "Automática, te avisamos antes") },
      { label: l("Cancellation", "Cancelación"), value: l("From settings", "Desde ajustes") },
    ],
    primary: l("Apply discount", "Aplicar descuento"),
    secondary: l("See terms", "Ver condiciones"),
    cue: l("Key terms sit beside the promotional claim.", "Condiciones clave al mismo nivel que la promoción."),
  },
  "comparison-prevention": {
    kind: "plans",
    badge: l("Clear comparison", "Comparación clara"),
    title: l("Eco detergent", "Detergente ecológico"),
    plans: [
      {
        name: l("2 L bottle", "Botella 2 L"),
        price: "3.00€",
        cadence: l("1.50€ per litre", "1,50€/L"),
        features: [l("Washes: 40", "Rinde 40 lavados"), l("0.08€ per wash", "0,08€ por lavado")],
      },
      {
        name: l("3 L refill", "Garrafa 3 L"),
        price: "3.99€",
        cadence: l("1.33€ per litre", "1,33€/L"),
        features: [l("Washes: 60", "Rinde 60 lavados"), l("0.07€ per wash", "0,07€ por lavado")],
      },
    ],
    cue: l("Normalised price per unit next to each option.", "Precio normalizado por unidad en cada opción."),
  },
  "fake-discount": {
    kind: "receipt",
    badge: l("Price history", "Historial de precio"),
    title: l("Studio headphones", "Auriculares Studio"),
    rows: [
      { label: l("Current price", "Precio actual"), value: "59€" },
      { label: l("Reference price", "Precio de referencia"), value: "79€" },
      { label: l("Previous price valid", "Vigencia del precio anterior"), value: l("1 Oct – 30 Nov 2026", "1 oct – 30 nov 2026") },
      { label: l("Lowest price (30 days)", "Precio más bajo (30 días)"), value: "59€" },
    ],
    total: { label: l("You pay today", "Pagas hoy"), value: "59€" },
    primary: l("Buy for 59€", "Comprar por 59€"),
    secondary: l("View history", "Ver historial"),
    cue: l("Honest reference price with verifiable dates.", "Referencia honesta con fechas verificables."),
  },
  "fake-activity": {
    kind: "stats",
    badge: l("Verified activity", "Actividad verificada"),
    title: l("Bookings this week", "Reservas de esta semana"),
    stats: [
      { value: "42", label: l("confirmed bookings", "reservas confirmadas") },
      { value: l("9–15 Dec", "9–15 dic"), label: l("period", "periodo") },
      { value: l("Real data", "Datos reales"), label: l("source", "fuente") },
    ],
    body: l(
      "If there is no recent activity, we do not show notifications.",
      "Si no hay actividad reciente, no mostramos notificaciones.",
    ),
    cue: l("Real, recent activity only when it helps the decision.", "Solo actividad real, reciente y relevante."),
  },
  "friend-spam": {
    kind: "dialog",
    badge: l("Invitations", "Invitaciones"),
    title: l("Invite friends", "Invitar a amigos"),
    body: l(
      "Review who you invite before sending. Nothing is sent automatically.",
      "Revisa a quién invitas antes de enviar. No enviamos nada automáticamente.",
    ),
    rows: [
      { label: "Marta G.", value: l("Preview ready", "Vista previa lista"), state: "checked" },
      { label: "Jon P.", value: l("Preview ready", "Vista previa lista"), state: "checked" },
      { label: "Lucía R.", value: l("Not selected", "Sin seleccionar"), state: "unchecked" },
    ],
    primary: l("Send 2 invitations", "Enviar 2 invitaciones"),
    secondary: l("Cancel", "Cancelar"),
    cue: l("Preview and consent before every send.", "Vista previa y consentimiento antes de cada envío."),
  },
  "permission-priming": {
    kind: "phone",
    badge: l("Location", "Ubicación"),
    title: l("Restaurants near you", "Restaurantes cerca de ti"),
    body: l(
      "We only use your location while you search nearby. You can also type an area manually.",
      "Solo usamos tu ubicación mientras buscas cerca. También puedes indicar una zona a mano.",
    ),
    actions: [{ label: l("Use my location", "Usar mi ubicación"), primary: true }, { label: l("Choose area", "Elegir zona") }],
    cue: l("Permission at the moment of need, without pressure.", "Permiso en el momento de necesidad, sin presión."),
  },
  "forced-registration": {
    kind: "dialog",
    badge: l("Checkout", "Checkout"),
    title: l("How would you like to continue?", "¿Cómo quieres continuar?"),
    body: l(
      "You can buy as a guest or create an account to save your history.",
      "Puedes comprar como invitado o crear una cuenta para guardar tu historial.",
    ),
    primary: l("Continue as guest", "Comprar como invitado"),
    secondary: l("Create account", "Crear cuenta"),
    cue: l("Guest checkout visible and unsurprising.", "Invitado disponible de forma visible, sin sorpresas."),
  },
  "autoplay-trap": {
    kind: "media",
    badge: l("Player", "Reproductor"),
    title: l("Documentary · episode 1", "Documental · capítulo 1"),
    meta: l("Autoplay off", "Reproducción automática desactivada"),
    body: l(
      "You can turn autoplay on in settings. We will remember your choice.",
      "Puedes activar la reproducción automática en ajustes. Recordaremos tu elección.",
    ),
    action: l("Play", "Reproducir"),
    cue: l("Autoplay is opt-in and remembers your preference.", "Autoplay opcional y preferencia recordada."),
  },
  "streak-pressure": {
    kind: "phone",
    badge: l("Habit", "Hábito"),
    title: l("5 days in a row", "5 días seguidos"),
    body: l(
      "Rest days do not break your progress. The streak is an optional aid, not an obligation.",
      "Los descansos no rompen tu progreso. La racha es una ayuda opcional, no una obligación.",
    ),
    rows: [
      { label: l("Active days", "Días activos"), value: "5" },
      { label: l("Rest days", "Días de descanso"), value: l("No penalty", "Sin penalización"), state: "on" },
    ],
    actions: [{ label: l("View progress", "Ver mi progreso"), primary: true }, { label: l("Turn off streaks", "Desactivar racha") }],
    cue: l("Progress without punishment for resting.", "Progreso sin castigo por descansar."),
  },
  "paywall-tease": {
    kind: "media",
    badge: l("Premium content", "Contenido premium"),
    title: l("This article is for subscribers", "Este artículo es para suscriptores"),
    meta: l("2 of 3 free articles read this month", "2 de 3 artículos gratis leídos este mes"),
    body: l(
      "You know it is premium before you start. The summary and date stay visible.",
      "Sabes que es premium antes de empezar. El resumen y la fecha siguen visibles.",
    ),
    action: l("See plans", "Ver planes"),
    cue: l("Limit announced before investing time.", "Límite anunciado antes de invertir tiempo."),
  },
  "anchored-bundling": {
    kind: "plans",
    badge: l("Transparent pricing", "Precio transparente"),
    title: l("Pick only what you use", "Elige lo que realmente usas"),
    plans: [
      { name: l("Notes", "Notas"), price: "12€", cadence: l("per year", "al año"), features: [l("All notes features", "Todas las funciones de notas")] },
      {
        name: l("Planner", "Planificador"),
        price: "10€",
        cadence: l("per year", "al año"),
        features: [l("Calendar and tasks", "Calendario y tareas")],
      },
      {
        name: l("Full bundle", "Pack completo"),
        price: "19€",
        cadence: l("per year", "al año"),
        features: [l("Includes both", "Incluye ambos"), l("Saves 3€ vs buying separately", "Ahorras 3€ frente a comprarlos por separado")],
      },
    ],
    cue: l("Standalone value visible and comparison honest.", "Valor individual visible y comparación real."),
  },
  "review-gating": {
    kind: "dialog",
    badge: l("Reviews", "Reseñas"),
    title: l("How was your stay?", "¿Cómo fue tu estancia?"),
    body: l(
      "We publish every review, positive or negative. Your opinion helps other guests.",
      "Publicamos todas las reseñas, positivas o negativas. Tu opinión ayuda a otros huéspedes.",
    ),
    field: { label: l("Your review", "Tu reseña"), value: l("Write your experience…", "Escribe aquí tu experiencia…") },
    primary: l("Publish review", "Publicar reseña"),
    secondary: l("Later", "Más tarde"),
    cue: l("Everyone is invited and nothing is filtered out.", "Se invita a todos y se publica sin filtrar."),
  },
  "loyalty-lock-in": {
    kind: "stats",
    badge: l("Rewards", "Recompensas"),
    title: l("Your balance", "Tu saldo"),
    stats: [
      { value: "240 pts", label: l("worth 12€", "equivalen a 12€") },
      { value: l("No expiry", "Sin caducidad"), label: l("while the account is active", "mientras la cuenta esté activa") },
      { value: l("100 pts", "100 pts"), label: l("minimum to redeem", "canje mínimo") },
    ],
    body: l(
      "Redeem your points on any purchase. No surprise expiry dates.",
      "Puedes canjear tus puntos en cualquier compra. Sin fechas sorpresa.",
    ),
    action: l("Redeem 12€", "Canjear 12€"),
    cue: l("Simple-to-redeem points with no punitive expiry.", "Puntos simples de canjear y sin caducidad punitiva."),
  },
  "scarcity-ladder": {
    kind: "stats",
    badge: l("Real availability", "Disponibilidad real"),
    title: l("12 seats left", "Quedan 12 plazas"),
    stats: [
      { value: "12", label: l("seats available", "plazas disponibles") },
      { value: l("19:40", "19:40"), label: l("Updated 2 min ago", "Actualizado hace 2 min") },
      { value: l("Booking system", "Sistema de reservas"), label: l("source", "fuente") },
    ],
    body: l(
      "One availability signal, shown only when it helps you decide.",
      "Mostramos una sola señal de disponibilidad, solo cuando es útil para decidir.",
    ),
    action: l("Book a seat", "Reservar plaza"),
    cue: l("One accurate signal instead of stacked badges.", "Una señal exacta en lugar de insignias apiladas."),
  },
  "ai-authority-washing": {
    kind: "dialog",
    badge: l("AI-assisted recommendation", "Recomendación con IA"),
    title: l("Hotel recommended for you", "Hotel recomendado para ti"),
    body: l(
      "Chosen from 8 hotels for price (<80€) and quiet area. Commercial ranking is shown separately.",
      "Elegido entre 8 hoteles por precio (<80€) y zona tranquila. El ranking comercial se muestra aparte.",
    ),
    rows: [
      { label: l("Criteria", "Criterios"), value: l("Price, location, ratings", "Precio, ubicación, valoraciones") },
      { label: l("Commercial influence", "Influencia comercial"), value: l("None in this slot", "Ninguna en este puesto"), state: "checked" },
      { label: l("Alternatives", "Alternativas"), value: l("See all 8 hotels", "Ver los 8 hoteles") },
    ],
    primary: l("See recommendation", "Ver recomendación"),
    secondary: l("Compare alternatives", "Comparar alternativas"),
    cue: l("Criteria, commercial disclosure and comparison available.", "Criterios, transparencia comercial y comparación disponibles."),
  },
  "negative-option-billing": {
    kind: "dialog",
    badge: l("Before you subscribe", "Antes de suscribirte"),
    title: l("12.99€/mo after 7-day trial", "12,99 €/mes tras 7 días de prueba"),
    body: l(
      "Nothing to pay today. We remind you 3 days before the first charge. Monthly renewal, cancel anytime.",
      "Hoy no pagas nada. Te avisamos 3 días antes del primer cobro. Renovación mensual, cancelable cuando quieras.",
    ),
    rows: [
      { label: l("First charge", "Primer cobro"), value: l("21 Dec 2026", "21 dic 2026") },
      { label: l("Advance notice", "Aviso previo"), value: l("18 Dec 2026", "18 dic 2026") },
      { label: l("Consent", "Consentimiento"), value: l("Tick to continue", "Marcar para continuar"), state: "unchecked" },
    ],
    primary: l("Agree and start trial", "Aceptar y empezar prueba"),
    secondary: l("Cancel", "Cancelar"),
    cue: l("Affirmative consent and reminder before renewal.", "Consentimiento afirmativo y aviso antes de renovar."),
  },
  "survey-to-sales-funnel": {
    kind: "dialog",
    badge: l("Quiz result", "Resultado del cuestionario"),
    title: l("Your profile: balanced routine", "Tu perfil: rutina equilibrada"),
    body: l(
      "Recommendation based on your answers: 3 simple habits. You do not need to buy anything.",
      "Recomendación basada en tus respuestas: 3 hábitos sencillos. No es necesario comprar nada.",
    ),
    rows: [
      { label: l("Score", "Puntuación"), value: "7/10" },
      { label: l("How it is calculated", "Cómo se calcula"), value: l("Your 6 answers", "Tus 6 respuestas") },
      { label: l("Next step", "Siguiente paso"), value: l("Optional", "Opcional") },
    ],
    primary: l("See free plan", "Ver plan gratuito"),
    secondary: l("Download results", "Descargar resultados"),
    cue: l("Assessment kept separate from sales and method explained.", "Evaluación separada de la venta y método explicado."),
  },
  "like-gating": {
    kind: "media",
    badge: l("Article open", "Artículo abierto"),
    title: l("Beginner's guide to hiking", "Guía de senderismo para principiantes"),
    meta: l("Free to read · no conditions", "Lectura libre · sin condiciones"),
    body: l(
      "The full content is available. If you enjoy it, you can like or subscribe — never required.",
      "El contenido está completo. Si te gusta, puedes darle a me gusta o suscribirte; nunca es obligatorio.",
    ),
    action: l("Like (optional)", "Me gusta (opcional)"),
    cue: l("Value is never locked behind an interaction.", "El valor no queda bloqueado tras una interacción."),
  },
  "validation-loop": {
    kind: "phone",
    badge: l("Notifications", "Notificaciones"),
    title: l("Reactions and likes", "Reacciones y me gusta"),
    body: l(
      "Choose when you want to hear about them. We bundle reactions so they do not interrupt you.",
      "Elige cuándo quieres enterarte. Agrupamos las reacciones para no interrumpirte.",
    ),
    rows: [
      { label: l("Reaction digest", "Resumen de reacciones"), value: l("Daily · 18:00", "Diario · 18:00"), state: "on" },
      { label: l("Instant alerts", "Avisos al instante"), value: l("Off", "Desactivado"), state: "off" },
      { label: l("Cadence", "Cadencia"), value: l("Daily / weekly", "Diaria / semanal"), state: "checked" },
    ],
    actions: [{ label: l("Save preferences", "Guardar preferencias"), primary: true }, { label: l("Cancel", "Cancelar") }],
    cue: l("Cadence chosen by you, with no dopamine spikes.", "Cadencia elegida por ti, sin picos de dopamina."),
  },
  "reaction-pressure": {
    kind: "consent",
    badge: l("Cause", "Causa solidaria"),
    title: l("Support the project", "Apoya el proyecto"),
    body: l(
      "You can donate directly or share if you want. Your support does not depend on reactions or sharing.",
      "Puedes donar directamente o compartir si quieres. Tu apoyo no depende de reacciones ni de compartir.",
    ),
    equal: [l("Donate now", "Donar ahora"), l("Share", "Compartir")],
    extra: l("More information", "Más información"),
    cue: l("Emotion without manipulation; support is transparent and optional.", "Emoción sin manipulación; apoyo transparente y opcional."),
  },
  "live-activity-indicator": {
    kind: "stats",
    badge: l("Real activity", "Actividad real"),
    title: l("Recent bookings", "Reservas recientes"),
    stats: [
      { value: l("14 today", "14 hoy"), label: l("confirmed bookings", "reservas confirmadas") },
      { value: l("19:42", "19:42"), label: l("local time", "hora local") },
      { value: l("12 / day", "12 / día"), label: l("Weekly average", "Media semanal") },
    ],
    body: l(
      "We show verified activity with a timestamp. Averages are labelled as averages.",
      "Mostramos actividad verificada con marca de tiempo. Las medias se etiquetan como medias.",
    ),
    action: l("Check availability", "Ver disponibilidad"),
    cue: l("Verifiable data with time, no urgency animation.", "Datos verificables, con hora y sin animación de urgencia."),
  },
  "social-cross-sell": {
    kind: "dialog",
    badge: l("Pairs with your purchase", "Combina con tu compra"),
    title: l("Technical socks · 14€", "Calcetines técnicos · 14€"),
    body: l(
      "Suggested because you bought running shoes. No hurry and no fake urgency.",
      "Sugeridos porque compraste zapatillas de running. Sin prisa ni falsa urgencia.",
    ),
    rows: [
      { label: l("Based on", "Basado en"), value: l("Your order #4821", "Tu pedido #4821") },
      { label: l("Add to order", "Añadir al pedido"), value: l("Optional", "Opcional"), state: "unchecked" },
    ],
    primary: l("Add to order", "Añadir al pedido"),
    secondary: l("No thanks", "No, gracias"),
    cue: l("Correlated recommendation, explained and optional.", "Recomendación correlacionada, explicada y opcional."),
  },
  "frequently-bought-together": {
    kind: "receipt",
    badge: l("Bundle builder", "Compra conjunta"),
    title: l("Build your bundle", "Monta tu lote"),
    rows: [{ label: l("Coffee maker", "Cafetera"), value: "49€" }],
    optIns: [
      { label: l("Ground coffee 500 g", "Café en grano 500 g"), value: "12€", state: "unchecked" },
      { label: l("Hand grinder", "Molino manual"), value: "24€", state: "unchecked" },
    ],
    total: { label: l("Total", "Total"), value: "49€" },
    primary: l("Add selected items", "Añadir seleccionados"),
    secondary: l("Keep browsing", "Seguir viendo"),
    cue: l("Individual prices and nothing pre-selected.", "Precios individuales y nada preseleccionado."),
  },
};

function Header({ badge, title, locale }: { badge?: L; title: L; locale: Locale }) {
  return (
    <div className="mb-4">
      {badge && (
        <span className="inline-flex border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300">
          {pick(badge, locale)}
        </span>
      )}
      <p className="mt-2 text-lg font-black leading-tight text-paper">{pick(title, locale)}</p>
    </div>
  );
}

function StateMark({ state }: { state: State }) {
  if (state === "on" || state === "off") {
    const on = state === "on";
    return (
      <span
        aria-hidden="true"
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition ${
          on ? "border-emerald-400/60 bg-emerald-400/30" : "border-white/15 bg-white/5"
        }`}
      >
        <span
          className={`absolute h-3.5 w-3.5 rounded-full transition ${on ? "right-1 bg-emerald-300" : "left-1 bg-white/40"}`}
        />
      </span>
    );
  }

  const checked = state === "checked";
  return (
    <span
      aria-hidden="true"
      className={`grid h-5 w-5 shrink-0 place-items-center border text-xs font-black ${
        checked ? "border-emerald-400/60 bg-emerald-400/20 text-emerald-300" : "border-white/20 text-transparent"
      }`}
    >
      ✓
    </span>
  );
}

function RowLine({ row, locale, tone = "default" }: { row: Row; locale: Locale; tone?: "default" | "emerald" }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 border px-3 py-2.5 text-sm ${
        tone === "emerald" ? "border-emerald-400/20 bg-emerald-400/[0.04]" : "border-white/10 bg-ink"
      }`}
    >
      <div className="min-w-0">
        <p className="text-paper">{pick(row.label, locale)}</p>
        {row.detail && <p className="mt-0.5 text-[11px] leading-4 text-muted">{pick(row.detail, locale)}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {row.value && <span className="text-xs text-muted">{pick(row.value, locale)}</span>}
        {row.state && <StateMark state={row.state} />}
      </div>
    </div>
  );
}

function PrimaryButton({ children, equal = false }: { children: ReactNode; equal?: boolean }) {
  if (equal) {
    return (
      <span
        className={`flex min-h-10 items-center justify-center border border-emerald-400/50 bg-emerald-400/15 px-3 py-2 text-center text-xs font-black text-emerald-100 ${FOCUS}`}
      >
        {children}
      </span>
    );
  }
  return (
    <span
      className={`flex min-h-10 items-center justify-center border border-emerald-400/60 bg-emerald-400/20 px-3 py-2 text-center text-xs font-black text-emerald-100 ${FOCUS}`}
    >
      {children}
    </span>
  );
}

function SecondaryButton({ children, equal = false }: { children: ReactNode; equal?: boolean }) {
  return (
    <span
      className={`flex min-h-10 items-center justify-center border px-3 py-2 text-center text-xs font-bold ${
        equal
          ? `border-emerald-400/50 bg-emerald-400/15 text-emerald-100 ${FOCUS}`
          : "border-emerald-400/25 bg-transparent text-emerald-200/90"
      } ${FOCUS}`}
    >
      {children}
    </span>
  );
}

function Cue({ cue, locale }: { cue: L; locale: Locale }) {
  return (
    <p className="mt-4 flex items-start gap-2 border-t border-emerald-400/15 pt-3 text-[11px] leading-5 text-emerald-300/80">
      <span aria-hidden="true" className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-[9px] font-black text-emerald-300">
        ✓
      </span>
      <span>{pick(cue, locale)}</span>
    </p>
  );
}

function renderSpec(spec: Spec, locale: Locale) {
  switch (spec.kind) {
    case "dialog":
      return (
        <div className="mx-auto max-w-sm border border-emerald-400/20 bg-ink p-5">
          <Header badge={spec.badge} title={spec.title} locale={locale} />
          {spec.body && <p className="text-sm leading-6 text-muted">{pick(spec.body, locale)}</p>}
          {spec.field && (
            <div className="mt-4">
              <p className="mb-1 text-[10px] uppercase tracking-[0.12em] text-muted">{pick(spec.field.label, locale)}</p>
              <div className="border border-white/10 bg-[#101010] px-3 py-2 text-sm text-paper/80">{pick(spec.field.value, locale)}</div>
            </div>
          )}
          {spec.rows && (
            <div className="mt-4 space-y-2">
              {spec.rows.map((row, index) => (
                <RowLine key={index} row={row} locale={locale} />
              ))}
            </div>
          )}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <PrimaryButton>{pick(spec.primary, locale)}</PrimaryButton>
            {spec.secondary && <SecondaryButton>{pick(spec.secondary, locale)}</SecondaryButton>}
          </div>
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );

    case "plans":
      return (
        <div>
          <Header badge={spec.badge} title={spec.title} locale={locale} />
          <div className={`grid gap-2 ${spec.plans.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
            {spec.plans.map((plan, index) => (
              <div key={index} className="flex flex-col border border-emerald-400/20 bg-ink p-3">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-300">{pick(plan.name, locale)}</p>
                <p className="mt-2 text-2xl font-black text-paper">{pick(plan.price, locale)}</p>
                {plan.cadence && <p className="text-[11px] text-muted">{pick(plan.cadence, locale)}</p>}
                <ul className="mt-3 space-y-1.5 text-[11px] leading-4 text-muted">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex gap-1.5">
                      <span aria-hidden="true" className="text-emerald-400">
                        ✓
                      </span>
                      <span>{pick(feature, locale)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-1 items-end">
                  <span className="flex min-h-9 w-full items-center justify-center border border-emerald-400/40 bg-emerald-400/10 px-2 text-center text-[11px] font-bold text-emerald-200">
                    {tx(locale, "Choose", "Elegir")} {pick(plan.name, locale)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );

    case "receipt":
      return (
        <div className="mx-auto max-w-md">
          <Header badge={spec.badge} title={spec.title} locale={locale} />
          <div className="space-y-2">
            {spec.rows.map((row, index) => (
              <RowLine key={index} row={row} locale={locale} />
            ))}
            {spec.optIns?.map((row, index) => (
              <RowLine key={`opt-${index}`} row={row} locale={locale} tone="emerald" />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-emerald-400/20 pt-3">
            <span className="text-sm font-bold text-paper">{pick(spec.total.label, locale)}</span>
            <span className="text-xl font-black text-emerald-300">{pick(spec.total.value, locale)}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <PrimaryButton>{pick(spec.primary, locale)}</PrimaryButton>
            {spec.secondary && <SecondaryButton>{pick(spec.secondary, locale)}</SecondaryButton>}
          </div>
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );

    case "settings":
      return (
        <div className="mx-auto max-w-md">
          <Header badge={spec.badge} title={spec.title} locale={locale} />
          {spec.subtitle && <p className="-mt-2 mb-4 text-[11px] uppercase tracking-[0.12em] text-muted">{pick(spec.subtitle, locale)}</p>}
          <div className="space-y-2">
            {spec.rows.map((row, index) => (
              <RowLine key={index} row={row} locale={locale} />
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {spec.actions.map((action, index) => (
              <div
                key={index}
                className={`flex items-center justify-between gap-3 border px-3 py-2.5 ${
                  index === spec.actions.length - 1 && spec.actions.length > 1
                    ? "border-emerald-400/40 bg-emerald-400/10"
                    : "border-white/10 bg-ink"
                }`}
              >
                <span className="text-sm font-bold text-emerald-200">{pick(action.label, locale)}</span>
                {action.detail && <span className="text-[10px] uppercase tracking-[0.1em] text-emerald-300/70">{pick(action.detail, locale)}</span>}
              </div>
            ))}
          </div>
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );

    case "phone":
      return (
        <div className="mx-auto max-w-[330px]">
          <PhoneShell>
            <div className="p-4">
              <Header badge={spec.badge} title={spec.title} locale={locale} />
              {spec.body && <p className="text-xs leading-5 text-muted">{pick(spec.body, locale)}</p>}
              {spec.rows && (
                <div className="mt-3 space-y-2">
                  {spec.rows.map((row, index) => (
                    <RowLine key={index} row={row} locale={locale} />
                  ))}
                </div>
              )}
              <div className="mt-4 space-y-2">
                {spec.actions.map((action, index) => (
                  <div key={index}>{action.primary ? <PrimaryButton>{pick(action.label, locale)}</PrimaryButton> : <SecondaryButton>{pick(action.label, locale)}</SecondaryButton>}</div>
                ))}
              </div>
            </div>
          </PhoneShell>
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );

    case "consent":
      return (
        <div className="mx-auto max-w-sm border border-emerald-400/20 bg-ink p-5">
          <Header badge={spec.badge} title={spec.title} locale={locale} />
          {spec.body && <p className="text-sm leading-6 text-muted">{pick(spec.body, locale)}</p>}
          {spec.toggles && (
            <div className="mt-4 space-y-2">
              {spec.toggles.map((row, index) => (
                <RowLine key={index} row={row} locale={locale} />
              ))}
            </div>
          )}
          {spec.equal && (
            <div className="mt-5 grid grid-cols-2 gap-2">
              {spec.equal.map((label, index) => (
                <PrimaryButton key={index} equal>
                  {pick(label, locale)}
                </PrimaryButton>
              ))}
            </div>
          )}
          {spec.extra && (
            <p className="mt-3 text-center text-[11px] text-emerald-300/80 underline underline-offset-2">{pick(spec.extra, locale)}</p>
          )}
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );

    case "media":
      return (
        <div className="mx-auto max-w-md border border-emerald-400/20 bg-ink">
          <div className="flex h-20 items-end border-b border-emerald-400/15 bg-gradient-to-br from-emerald-400/15 via-transparent to-transparent p-3">
            <span className="text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">{pick(spec.badge ?? l("Content", "Contenido"), locale)}</span>
          </div>
          <div className="p-4">
            <p className="text-lg font-black leading-tight text-paper">{pick(spec.title, locale)}</p>
            {spec.meta && <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-emerald-300/80">{pick(spec.meta, locale)}</p>}
            {spec.body && <p className="mt-3 text-sm leading-6 text-muted">{pick(spec.body, locale)}</p>}
            {spec.action && (
              <div className="mt-4">
                <PrimaryButton>{pick(spec.action, locale)}</PrimaryButton>
              </div>
            )}
            <Cue cue={spec.cue} locale={locale} />
          </div>
        </div>
      );

    case "feed":
      return (
        <div className="mx-auto max-w-md">
          <Header badge={spec.badge} title={spec.title} locale={locale} />
          <div className="space-y-2">
            {spec.items.map((item, index) => (
              <div key={index} className="flex items-center gap-3 border border-white/10 bg-ink p-3">
                <span aria-hidden="true" className="h-10 w-10 shrink-0 border border-emerald-400/20 bg-gradient-to-br from-emerald-400/20 to-transparent" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-paper">{pick(item.title, locale)}</p>
                  {item.meta && <p className="text-[10px] uppercase tracking-[0.1em] text-muted">{pick(item.meta, locale)}</p>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 border border-emerald-400/30 bg-emerald-400/[0.06] p-3 text-center">
            <p className="text-xs leading-5 text-emerald-200">{pick(spec.end, locale)}</p>
          </div>
          {spec.action && (
            <div className="mt-3">
              <SecondaryButton>{pick(spec.action, locale)}</SecondaryButton>
            </div>
          )}
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );

    case "stats":
      return (
        <div className="mx-auto max-w-md">
          <Header badge={spec.badge} title={spec.title} locale={locale} />
          <div className={`grid gap-2 ${spec.stats.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
            {spec.stats.map((stat, index) => (
              <div key={index} className="border border-emerald-400/20 bg-ink p-3">
                <p className="text-base font-black leading-tight text-emerald-300">{pick(stat.value, locale)}</p>
                <p className="mt-1 text-[10px] uppercase leading-4 tracking-[0.08em] text-muted">{pick(stat.label, locale)}</p>
              </div>
            ))}
          </div>
          {spec.body && <p className="mt-3 text-xs leading-5 text-muted">{pick(spec.body, locale)}</p>}
          {spec.action && (
            <div className="mt-3">
              <PrimaryButton>{pick(spec.action, locale)}</PrimaryButton>
            </div>
          )}
          <Cue cue={spec.cue} locale={locale} />
        </div>
      );
  }
}

export function EthicalAlternativeVisual({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const spec = specs[slug];

  return (
    <div className="border border-emerald-400/15 bg-[#0c0c0c] p-4 sm:p-5">
      {spec ? (
        renderSpec(spec, locale)
      ) : (
        <div className="mx-auto max-w-sm border border-emerald-400/20 bg-ink p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-emerald-400">{tx(locale, "Ethical alternative", "Alternativa ética")}</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {tx(
              locale,
              "A neutral interface that explains the options before asking for a decision.",
              "Una interfaz neutra que explica las opciones antes de pedir una decisión.",
            )}
          </p>
          <Cue cue={l("Clear options, no pressure.", "Opciones claras, sin presión.")} locale={locale} />
        </div>
      )}
    </div>
  );
}
