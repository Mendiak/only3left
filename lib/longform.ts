import type { Locale } from "@/lib/i18n";

export type LongformSection = { heading: string; paragraphs: string[] };
export type LongformSource = { label: string; url: string };

export type Longform = {
  intro: string;
  sections: LongformSection[];
  sources: LongformSource[];
};

export function hasLongform(slug: string) {
  return Boolean(longform[slug]);
}

/**
 * Deep content for the patterns that already receive impressions in Search
 * Console. The remaining patterns keep their short entries until they earn a
 * query of their own; this is deliberately not generated for every pattern at once.
 */
export const longform: Record<string, Record<Locale, Longform>> = {
  "roach-motel": {
    en: {
      intro:
        "The roach motel is the canonical subscription dark pattern: you can check in, but you cannot check out. It was named by the sociologist and consumer advocate Tom Watson in the 1980s and formalised into the dark pattern canon by Harry Brignull in 2010. Nearly four decades later it remains the most common pattern in European and North American subscription products, and the one regulators have been slowest to fix.",
      sections: [
        {
          heading: "How the mechanism actually works",
          paragraphs: [
            "A roach motel is not one screen; it is an asymmetry distributed across a customer journey. Sign-up is one click, one field, one social login. Cancellation is a settings page nested under Billing, which is nested under Account, which requires re-authentication, which opens a support article, which recommends a live chat during business hours.",
            "The individual steps are defensible in isolation. Combined, they convert a two-second decision into a twenty-minute project, and the project is scheduled for a moment when the user has time — which is exactly when they have stopped being in a hurry to leave. That delay is the revenue model.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "Gym memberships made this pattern famous by requiring an in-person visit or a registered letter to cancel. Streaming services refined it digitally: cancel online, but only after a retention flow that offers a discount, then a pause, then a reminder of what you will lose. SaaS products add a third variant, where the cancellation button is replaced by a \"contact sales\" link, and the sales conversation is the cancellation form.",
            "The pattern also appears in trials. A seven-day free trial that requires a card and converts silently is a roach motel with a shorter corridor: entry is instant, exit requires remembering a date.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Three levers do the work. Loss aversion makes the retention offer feel like a threat of loss rather than a discount. Present bias makes the future cancellation task feel cheap while the current friction feels expensive. Cognitive load supplies the excuse: the user does not decide not to cancel, they simply fail to finish.",
            "The effect compounds at scale. A ten percent drop in voluntary churn is worth more to a subscription business than a ten percent increase in acquisition, which is why the pressure is applied at exit rather than at entry.",
          ],
        },
        {
          heading: "What the law says now",
          paragraphs: [
            "The EU's amended Consumer Rights Directive and the Digital Services Act both require that withdrawing from a contract be as easy as entering it, and the FTC's click-to-cancel rule applies the same principle in the United States: if you can subscribe online, you must be able to cancel online, without a phone call, an email, or a retention interview.",
            "The roach motel is therefore moving from an ethics problem to a compliance problem. The practical consequence is architectural: cancellation has to be designed at the same time as onboarding, not bolted on after a growth review.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Put a Cancel plan link at the top level of account settings, labelled with the words \"cancel\", not \"manage\". Show the effective date and the final charge before confirmation. Confirm the cancellation by email immediately, with the amount that will not be charged.",
            "If you want retention, earn it before the exit: offer a pause instead of a discount, state clearly what the customer loses, and accept the answer the first time. A cancellation flow that respects the decision produces fewer chargebacks and fewer regulator questions than one that delays it.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        {
          label: "Mathur et al., Dark Patterns at Scale (2019)",
          url: "https://arxiv.org/abs/1907.07032",
        },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
        {
          label: "Directive 2005/29/EC on unfair commercial practices",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
      ],
    },
    es: {
      intro:
        "El roach motel es el patrón oscuro de suscripción canónico: puedes entrar, pero no puedes salir. Lo nombró el defensor del consumidor Tom Watson en los años ochenta y Harry Brignull lo incorporó al canon de los patrones oscuros en 2010. Casi cuatro décadas después sigue siendo el patrón más común en productos de suscripción europeos y norteamericanos, y el que los reguladores han tardado más en corregir.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "Un roach motel no es una pantalla: es una asimetría distribuida a lo largo del recorrido del cliente. El alta es un clic, un campo, un inicio de sesión social. La cancelación es una página de ajustes dentro de Facturación, dentro de Cuenta, que exige reautenticarse, que abre un artículo de ayuda, que recomienda un chat en horario comercial.",
            "Cada paso es defendible por separado. Combinados convierten una decisión de dos segundos en un proyecto de veinte minutos, y el proyecto se agenda para un momento en el que el usuario tenga tiempo, que es justo cuando ha dejado de tener prisa por irse. Ese retraso es el modelo de negocio.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Los gimnasios hicieron famoso el patrón al exigir una visita presencial o una carta certificada para cancelar. Los servicios de streaming lo refinaron en digital: cancela online, pero solo tras un flujo de retención que ofrece un descuento, luego una pausa, luego un recordatorio de lo que perderás. El SaaS añade una tercera variante, donde el botón de cancelar se sustituye por un enlace a «contactar con ventas», y la conversación comercial es el formulario de cancelación.",
            "El patrón también aparece en las pruebas. Una prueba gratis de siete días que exige tarjeta y convierte en silencio es un roach motel con un pasillo más corto: entrar es instantáneo, salir exige recordar una fecha.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "Tres palancas hacen el trabajo. La aversión a la pérdida hace que la oferta de retención se sienta como una amenaza de pérdida en lugar de un descuento. El sesgo de presente hace que la tarea futura de cancelar parezca barata mientras la fricción actual parece cara. La carga cognitiva pone la excusa: el usuario no decide no cancelar, simplemente no termina.",
            "El efecto se multiplica a escala. Una caída del diez por ciento en el churn voluntario vale más para un negocio de suscripción que un aumento del diez por ciento en adquisición, y por eso la presión se aplica a la salida y no a la entrada.",
          ],
        },
        {
          heading: "Qué dice la ley ahora",
          paragraphs: [
            "La Directiva europea de derechos del consumidor, modificada, y el Reglamento de Servicios Digitales exigen que retirarse de un contrato sea tan fácil como entrar en él, y la norma click-to-cancel de la FTC aplica el mismo principio en Estados Unidos: si puedes suscribirte online, debes poder cancelar online, sin llamada, sin correo y sin entrevista de retención.",
            "El roach motel pasa así de ser un problema ético a ser un problema de cumplimiento. La consecuencia práctica es arquitectónica: la cancelación debe diseñarse a la vez que el onboarding, no atornillarse después de una revisión de crecimiento.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Pon un enlace de Cancelar plan en el primer nivel de los ajustes de cuenta, etiquetado con la palabra «cancelar», no «gestionar». Muestra la fecha efectiva y el último cargo antes de confirmar. Confirma la cancelación por correo de inmediato, con el importe que no se cobrará.",
            "Si quieres retención, gánatela antes de la salida: ofrece una pausa en lugar de un descuento, explica con claridad qué pierde el cliente y acepta la respuesta la primera vez. Un flujo de cancelación que respeta la decisión genera menos contracargos y menos preguntas de reguladores que uno que la retrasa.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        { label: "Mathur et al., Dark Patterns at Scale (2019)", url: "https://arxiv.org/abs/1907.07032" },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
        {
          label: "Directiva 2005/29/CE sobre prácticas comerciales desleales",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
      ],
    },
  },

  "fake-scarcity": {
    en: {
      intro:
        "Fake scarcity manufactures a shortage that does not exist: three rooms left, two seats at this price, a stock bar that has been at eleven percent for a year. The claim is usually formatted as data — a number, a bar, a timer — which is exactly what makes it persuasive. Numbers read as measurements, and measurements read as neutral.",
      sections: [
        {
          heading: "How the mechanism works",
          paragraphs: [
            "Real scarcity changes the expected cost of waiting: if the item may be gone tomorrow, waiting has a price. Fake scarcity borrows that logic without the underlying constraint. The interface presents a limit, omits the evidence for it, and leaves the user to resolve the uncertainty in the direction of buying.",
            "The strongest versions combine three signals at once: popularity (\"12 people are viewing this\"), proximity (\"only 3 left\"), and time (\"this price ends in 04:59\"). Each is individually weak. Together they produce a small, coherent narrative of a market about to close.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "Travel booking sites are the classic habitat: the same three rooms are available on every visit, every day, for every visitor. Ecommerce adds the stock bar that never moves. Ticketing adds the queue position that resets. Flash-sale platforms add the \"X people bought this in the last hour\" ticker, which is often computed from a static number.",
            "The tell is reproducibility. Real inventory changes when other people buy. Fake inventory changes when you refresh.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Loss aversion is roughly twice as strong as the pleasure of an equivalent gain, so the threat of missing out outweighs the benefit of a good deal. FOMO supplies the social frame, and cognitive load prevents the user from checking whether the claim is true before the timer reaches zero.",
            "Scarcity also shortens the comparison process. Under time pressure, people evaluate options sequentially rather than comparatively, which means the second tab never gets opened.",
          ],
        },
        {
          heading: "What the law says",
          paragraphs: [
            "Falsely stating that a product will only be available for a very limited time, or that it is available only on particular terms, is listed as a misleading practice in the annex to the EU Unfair Commercial Practices Directive. The Digital Services Act separately bans dark patterns on regulated platforms, and the FTC has brought enforcement actions over fabricated demand and countdown timers.",
            "The legal test is usually not whether the shortage is real but whether the trader can substantiate the claim at the time it was made. A number without a source is a liability.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Show inventory only when it is accurate, current, and actionable — and say where it comes from. If a price genuinely ends, show the end date with a timezone and let it expire. If the item is popular, say so once, with a real period and denominator, rather than stacking three pressure signals on one screen.",
            "The commercial case is not weaker than it looks. Repeated fake scarcity trains customers to ignore urgency messaging entirely, which is why the pattern's conversion lift decays while its regulatory exposure does not.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        { label: "Mathur et al., Dark Patterns at Scale (2019)", url: "https://arxiv.org/abs/1907.07032" },
        {
          label: "Directive 2005/29/EC, Annex I (misleading practices)",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
      ],
    },
    es: {
      intro:
        "La escasez falsa fabrica una carencia que no existe: solo quedan tres habitaciones, dos asientos a este precio, una barra de stock que lleva un año en el once por ciento. La afirmación suele presentarse como dato —un número, una barra, un contador— y eso es precisamente lo que la hace persuasiva. Los números se leen como mediciones, y las mediciones como neutralidad.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "La escasez real cambia el coste esperado de esperar: si el artículo puede desaparecer mañana, esperar tiene un precio. La escasez falsa toma prestada esa lógica sin la restricción que la sostiene. La interfaz presenta un límite, omite la evidencia y deja que el usuario resuelva la incertidumbre en la dirección de comprar.",
            "Las versiones más fuertes combinan tres señales a la vez: popularidad («12 personas están viendo esto»), proximidad («solo quedan 3») y tiempo («este precio termina en 04:59»). Cada una es débil por separado. Juntas producen una pequeña narrativa coherente de un mercado a punto de cerrar.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Las webs de reservas de viajes son el hábitat clásico: las mismas tres habitaciones están disponibles en cada visita, cada día, para cada visitante. El ecommerce añade la barra de stock que nunca se mueve. La venta de entradas añade la posición en la cola que se reinicia. Las plataformas de venta flash añaden el contador de «X personas compraron en la última hora», a menudo calculado sobre un número estático.",
            "La señal es la reproducibilidad. El inventario real cambia cuando otra gente compra. El inventario falso cambia cuando recargas.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "La aversión a la pérdida es aproximadamente el doble de fuerte que el placer de una ganancia equivalente, así que la amenaza de perdérselo supera el beneficio de una buena oferta. El FOMO aporta el marco social y la carga cognitiva impide comprobar si la afirmación es cierta antes de que el contador llegue a cero.",
            "La escasez también acorta el proceso de comparación. Bajo presión temporal, la gente evalúa opciones de forma secuencial en lugar de comparativa, y eso significa que la segunda pestaña nunca se abre.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "Afirmar falsamente que un producto solo estará disponible durante un tiempo muy limitado, o solo en determinadas condiciones, figura como práctica engañosa en el anexo de la Directiva europea sobre prácticas comerciales desleales. El Reglamento de Servicios Digitales prohíbe además los patrones oscuros en plataformas reguladas, y la FTC ha abierto expedientes por demanda fabricada y contadores falsos.",
            "La prueba legal no suele ser si la escasez es real, sino si el comerciante puede acreditar la afirmación en el momento en que la hizo. Un número sin fuente es un pasivo.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Muestra inventario solo cuando sea exacto, actual y accionable, y di de dónde sale. Si un precio termina de verdad, muestra la fecha de fin con zona horaria y deja que caduque. Si el artículo es popular, dilo una vez, con un periodo y un denominador reales, en lugar de apilar tres señales de presión en una pantalla.",
            "El argumento comercial no es tan débil como parece. La escasez falsa repetida entrena al cliente a ignorar por completo los mensajes de urgencia, y por eso el aumento de conversión del patrón decae mientras su exposición regulatoria no.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        { label: "Mathur et al., Dark Patterns at Scale (2019)", url: "https://arxiv.org/abs/1907.07032" },
        {
          label: "Directiva 2005/29/CE, anexo I (prácticas engañosas)",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
      ],
    },
  },

  confirmshaming: {
    en: {
      intro:
        "Confirmshaming writes the refusal so that refusing sounds like a character flaw. \"No thanks, I prefer paying full price.\" \"No, I don't want to save money.\" The option is technically available, and technically labelled — it is just labelled with an insult, so that the cost of saying no is social rather than financial.",
      sections: [
        {
          heading: "How the mechanism works",
          paragraphs: [
            "Every opt-out is a small identity statement. Confirmshaming attaches a negative identity to the refusal, then leaves the accept option neutral. The user is no longer choosing between two features; they are choosing between being sensible and being the kind of person the copy describes.",
            "The technique is cheap to implement and hard to prosecute, which is why it survives: it changes the framing of a choice rather than the availability of one. That also makes it the pattern most likely to be present in a product whose team would never describe itself as manipulative.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "Newsletter modals are the densest concentration: \"No thanks, I like being uninformed\" next to a pre-filled email field. Ecommerce adds the discount popup that frames dismissal as hating savings. Subscription cancellations add a variant where the decline reads \"No, I don't want to improve my business\", and the accept button is the only one styled as a button.",
            "The most consequential version appears in consent flows, where the reject link says \"No, I don't care about my privacy\" and the accept button says \"Agree and continue\". Here the shame is doing regulatory work, which is precisely why several data-protection authorities have treated it as invalid consent.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "The lever is commitment bias plus social pressure. People prefer to act consistently with a positive self-image, and the copy makes refusal inconsistent with one. The effect is small in absolute terms, which is exactly why it is used: it nudges the marginal user at almost no cost.",
            "It also works asymmetrically. The user who accepts does not notice the framing; the user who refuses has to absorb a small insult to get what they wanted. Most people are not willing to spend emotional energy on a newsletter popup.",
          ],
        },
        {
          heading: "What the law says",
          paragraphs: [
            "Confirmshaming sits in a grey zone. It is generally not a false statement, so it is not caught by prohibitions on misleading advertising in the way a fake countdown is. But under the EU's unfair commercial practices rules, aggressive practices that impair the consumer's freedom of choice through non-physical pressure can be caught, and under GDPR consent must be freely given, which a guilt-based refusal undermines.",
            "Several national consumer authorities have included confirmshaming in guidance on dark patterns, and the European Commission's 2023 assessment of consent banners singled out emotionally loaded refusal language.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Label the refusal with what it does, not with what it says about the person: \"Continue without subscribing\", \"No thanks\", \"Decline\". If you need a reason to offer, put it in the body copy, not in the button.",
            "The same design that avoids the insult also performs better in the long run, because it does not generate the small resentment that turns into unsubscribes, ad blockers, and one-star reviews that mention the popup rather than the product.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        {
          label: "Directive 2005/29/EC on unfair commercial practices",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
      ],
    },
    es: {
      intro:
        "El confirmshaming redacta el rechazo de forma que rechazar suene a defecto de carácter. «No gracias, prefiero pagar el precio completo». «No, no quiero ahorrar dinero». La opción está técnicamente disponible y técnicamente etiquetada: solo que la etiqueta es un insulto, de modo que el coste de decir que no es social en lugar de económico.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "Cada opt-out es una pequeña declaración de identidad. El confirmshaming asocia una identidad negativa al rechazo y deja la opción de aceptar en neutro. El usuario ya no elige entre dos funciones: elige entre ser sensato y ser el tipo de persona que describe el texto.",
            "La técnica es barata de implementar y difícil de perseguir, y por eso sobrevive: cambia el marco de una elección, no su disponibilidad. Eso también la convierte en el patrón más probable en un producto cuyo equipo jamás se describiría como manipulador.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Los modales de newsletter son la mayor concentración: «No gracias, me gusta estar desinformado» junto a un campo de correo ya relleno. El ecommerce añade el popup de descuento que enmarca cerrar como odiar los ahorros. Las cancelaciones de suscripción añaden una variante en la que el rechazo dice «No, no quiero mejorar mi negocio», y el botón de aceptar es el único con aspecto de botón.",
            "La versión más consecuente aparece en los flujos de consentimiento, donde el enlace de rechazo dice «No, no me importa mi privacidad» y el botón de aceptar dice «Aceptar y continuar». Aquí la vergüenza hace trabajo regulatorio, y por eso varias autoridades de protección de datos lo han tratado como consentimiento inválido.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "La palanca es el sesgo de compromiso más la presión social. La gente prefiere actuar de forma coherente con una autoimagen positiva, y el texto hace que rechazar resulte incoherente con ella. El efecto es pequeño en términos absolutos, y precisamente por eso se usa: mueve al usuario marginal a coste casi nulo.",
            "También funciona de forma asimétrica. Quien acepta no percibe el encuadre; quien rechaza tiene que absorber un pequeño insulto para conseguir lo que quería. La mayoría no está dispuesta a gastar energía emocional en un popup de newsletter.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "El confirmshaming vive en una zona gris. En general no es una afirmación falsa, así que no cae en las prohibiciones de publicidad engañosa como un contador inventado. Pero, según las normas europeas de prácticas desleales, las prácticas agresivas que menoscaban la libertad de elección mediante presión no física pueden ser sancionables, y bajo el RGPD el consentimiento debe ser libre, algo que un rechazo culpabilizador socava.",
            "Varias autoridades nacionales de consumo han incluido el confirmshaming en sus guías sobre patrones oscuros, y la evaluación de la Comisión Europea de 2023 sobre banners de consentimiento señaló el lenguaje de rechazo cargado emocionalmente.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Etiqueta el rechazo por lo que hace, no por lo que dice de la persona: «Continuar sin suscribirse», «No gracias», «Rechazar». Si necesitas dar un motivo, ponlo en el cuerpo del texto, no en el botón.",
            "El mismo diseño que evita el insulto también rinde mejor a largo plazo, porque no genera el pequeño resentimiento que se convierte en bajas, bloqueadores de anuncios y reseñas de una estrella que mencionan el popup en lugar del producto.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        {
          label: "Directiva 2005/29/CE sobre prácticas comerciales desleales",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
      ],
    },
  },

  misdirection: {
    en: {
      intro:
        "Misdirection is the deliberate allocation of attention: the promotional claim gets the colour, the contrast and the motion, while the term that costs money gets eleven-pixel grey text. Nothing is hidden. Everything is visible. The user simply never looks at the part that matters, and the design has ensured they will not.",
      sections: [
        {
          heading: "How the mechanism works",
          paragraphs: [
            "Visual attention is finite and largely involuntary. High contrast, saturated colour, large type and movement capture it before deliberate scanning begins. Misdirection exploits that ordering: put the free shipping banner at the top, the recurring charge at the bottom in low-contrast grey, and the eye will do the rest.",
            "The pattern is often invisible to the team that ships it, because each element is individually reasonable. A marketing banner is legitimate. A small price disclosure is legitimate. Placing them so that one is read and the other is not is a design decision, and it is the one that gets audited.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "Checkout pages that place a bright discount badge beside a small recurring-billing note. Pricing pages where the annual plan's total cost is shown in a footnote while the monthly-looking figure dominates. Subscription sign-ups where the free trial dominates and the auto-renewal date is set in the lightest available grey.",
            "A subtler variant uses motion: an animated badge or a pulsing element pulls the eye away from a disclosure that sits next to it. Motion is the strongest attentional cue available in a browser, and it is usually deployed for exactly that reason.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Attentional capture is pre-conscious. The user does not choose to look at the bright element; the visual system prioritises it. By the time deliberate reading starts, the click is often already forming.",
            "The design also exploits a reasonable heuristic: people assume that important information will be presented prominently. When it is not, they infer it is not important, which converts a layout choice into a belief about the terms.",
          ],
        },
        {
          heading: "What the law says",
          paragraphs: [
            "Material information must be presented clearly, intelligibly and in good time. Under the EU Unfair Commercial Practices Directive, hiding material information, or presenting it in an unclear, unintelligible, ambiguous or untimely manner, is an omission that can make a practice misleading — even when the information appears somewhere on the page.",
            "The FTC applies the same logic to negative-option marketing: the material terms must be clear and conspicuous, not merely technically disclosed.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Rank information by consequence, not by conversion. If a charge will recur, it belongs next to the price, in the same type size and contrast. If a term changes the total, it belongs above the fold of the checkout, not in a footnote.",
            "A simple audit catches most cases: screenshot the page, blur it, and look at what survives. If the only thing still legible is the promotional claim, the hierarchy is doing the misdirection.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        {
          label: "Directive 2005/29/EC on unfair commercial practices",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
      ],
    },
    es: {
      intro:
        "El desvío de atención es la asignación deliberada de la mirada: el reclamo promocional recibe el color, el contraste y el movimiento, mientras el término que cuesta dinero recibe texto gris de once píxeles. Nada está oculto. Todo es visible. El usuario simplemente nunca mira la parte que importa, y el diseño se ha asegurado de que no lo haga.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "La atención visual es finita y en buena parte involuntaria. El alto contraste, el color saturado, el cuerpo grande y el movimiento la capturan antes de que empiece el escaneo deliberado. El desvío explota ese orden: pon el banner de envío gratis arriba y el cargo recurrente abajo en gris de bajo contraste, y el ojo hará el resto.",
            "El patrón suele ser invisible para el equipo que lo publica, porque cada elemento es razonable por separado. Un banner de marketing es legítimo. Una divulgación pequeña del precio es legítima. Colocarlos de modo que uno se lea y la otra no es una decisión de diseño, y es la que se audita.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Checkouts que colocan un badge de descuento brillante junto a una nota pequeña de facturación recurrente. Páginas de precios donde el coste total del plan anual aparece en una nota al pie mientras domina la cifra que parece mensual. Altas de suscripción donde domina la prueba gratis y la fecha de renovación automática está en el gris más claro disponible.",
            "Una variante más sutil usa el movimiento: un badge animado o un elemento que pulsa arrastra el ojo lejos de una divulgación situada al lado. El movimiento es la señal atencional más fuerte disponible en un navegador, y normalmente se despliega exactamente por eso.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "La captura atencional es preconsciente. El usuario no elige mirar el elemento brillante; el sistema visual lo prioriza. Cuando empieza la lectura deliberada, el clic suele estar ya formándose.",
            "El diseño también explota una heurística razonable: la gente asume que la información importante se presentará de forma prominente. Cuando no lo está, infiere que no es importante, lo que convierte una decisión de maquetación en una creencia sobre las condiciones.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "La información material debe presentarse de forma clara, inteligible y oportuna. Según la Directiva europea sobre prácticas comerciales desleales, ocultar información material o presentarla de forma poco clara, ininteligible, ambigua o tardía es una omisión que puede hacer engañosa la práctica, incluso cuando la información aparece en algún lugar de la página.",
            "La FTC aplica la misma lógica al marketing de opción negativa: las condiciones materiales deben ser claras y visibles, no meramente divulgadas en sentido técnico.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Ordena la información por consecuencia, no por conversión. Si un cargo se va a repetir, va junto al precio, con el mismo cuerpo y contraste. Si una condición cambia el total, va por encima del pliegue del checkout, no en una nota al pie.",
            "Una auditoría sencilla atrapa la mayoría de los casos: haz una captura de la página, desenfócala y mira qué sobrevive. Si lo único legible es el reclamo promocional, la jerarquía está haciendo el desvío.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        {
          label: "Directiva 2005/29/CE sobre prácticas comerciales desleales",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
      ],
    },
  },

  "paywall-tease": {
    en: {
      intro:
        "The paywall tease shows enough to create commitment and withholds exactly the part that answers the question. A recipe reveals the story of the dish and hides the quantities. A comparison article reveals the criteria and hides the verdict. The user has already invested attention, and the wall converts that investment into a subscription decision rather than an information decision.",
      sections: [
        {
          heading: "How the mechanism works",
          paragraphs: [
            "The pattern depends on the sunk-cost effect. Reading four hundred words creates a small sense of ownership over the answer, and the paywall arrives precisely when the cost of abandoning exceeds the cost of paying. Placement is the whole design: too early and there is no commitment, too late and the user has the answer.",
            "The most aggressive versions combine the tease with a registration wall rather than a payment wall. An email address is cheap, and once collected it can be monetised through marketing, so the wall does not even need the paywall to be profitable.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "News sites that let you read two paragraphs of an analysis before a modal. Recipe sites that hide the ingredient list behind a newsletter signup, often after a thousand-word personal essay. Research databases that show the abstract and the first page of results. Course platforms that show the curriculum and gate the first lesson.",
            "The pattern is especially common where content is expensive to produce and hard to differentiate, which is why the wall tends to climb higher as the economics tighten.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Commitment plus information asymmetry. The user knows the answer exists and knows they were close to it, which makes the gap feel like an unfinished task. Unfinished tasks are unpleasant to leave open, and the subscription is presented as the way to close it.",
            "The tease also disguises the commercial nature of the transaction. The user believes they are deciding whether to subscribe to a publication; in practice they are deciding whether to abandon a question they have already invested in.",
          ],
        },
        {
          heading: "What the law says",
          paragraphs: [
            "Paywalls themselves are lawful; withholding content you own is not a dark pattern. The problem is the disclosure. Under EU and US rules, the material terms of an offer — including the fact that access requires payment or registration — must be clear before the user invests effort.",
            "In practice, this means the gate must be visible at the point where the user decides to read, not only at the point where they try to finish. Several EU consumer authorities have treated late disclosure of a registration requirement as a misleading omission.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Mark premium content before the reader starts: a label, a lock icon, a stated word count. If you use a metered model, show the meter. If the answer is behind the wall, say so in the first paragraph rather than the tenth.",
            "For educational and reference content, the stronger long-term play is usually to give the answer and monetise the depth: worked examples, data, tooling. Withholding the conclusion generates subscriptions from irritation, and irritation churns.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        {
          label: "Directive 2005/29/EC on unfair commercial practices",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
      ],
    },
    es: {
      intro:
        "El cebo de paywall muestra lo suficiente para crear compromiso y retiene exactamente la parte que responde a la pregunta. Una receta revela la historia del plato y esconde las cantidades. Un artículo comparativo revela los criterios y esconde el veredicto. El usuario ya ha invertido atención, y el muro convierte esa inversión en una decisión de suscripción en lugar de una decisión informativa.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "El patrón depende del efecto de coste hundido. Leer cuatrocientas palabras crea una pequeña sensación de propiedad sobre la respuesta, y el muro llega justo cuando el coste de abandonar supera el de pagar. La colocación lo es todo: demasiado pronto no hay compromiso, demasiado tarde el usuario ya tiene la respuesta.",
            "Las versiones más agresivas combinan el cebo con un muro de registro en lugar de un muro de pago. Un correo electrónico es barato y, una vez captado, se puede monetizar con marketing, así que el muro ni siquiera necesita el pago para ser rentable.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Sitios de noticias que dejan leer dos párrafos de un análisis antes de un modal. Webs de recetas que esconden la lista de ingredientes tras una suscripción a la newsletter, a menudo después de un ensayo personal de mil palabras. Bases de datos de investigación que muestran el resumen y la primera página de resultados. Plataformas de cursos que muestran el temario y bloquean la primera lección.",
            "El patrón es especialmente común donde el contenido es caro de producir y difícil de diferenciar, y por eso el muro tiende a subir cuanto más se aprieta la economía.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "Compromiso más asimetría de información. El usuario sabe que la respuesta existe y sabe que estuvo cerca, lo que hace que el hueco se sienta como una tarea sin terminar. Las tareas sin terminar son desagradables de dejar abiertas, y la suscripción se presenta como la forma de cerrarlas.",
            "El cebo también disfraza la naturaleza comercial de la transacción. El usuario cree que está decidiendo suscribirse a una publicación; en la práctica está decidiendo si abandona una pregunta en la que ya invirtió.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "Los paywalls son legales; retener contenido propio no es un patrón oscuro. El problema es la divulgación. Según las normas europeas y estadounidenses, las condiciones materiales de una oferta —incluido el hecho de que el acceso requiere pago o registro— deben ser claras antes de que el usuario invierta esfuerzo.",
            "En la práctica, eso significa que el muro debe ser visible en el punto en el que el usuario decide leer, no solo en el punto en el que intenta terminar. Varias autoridades europeas de consumo han tratado la divulgación tardía de un requisito de registro como omisión engañosa.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Marca el contenido premium antes de que el lector empiece: una etiqueta, un icono de candado, un recuento de palabras. Si usas un modelo medido, muestra el medidor. Si la respuesta está tras el muro, dilo en el primer párrafo y no en el décimo.",
            "Para contenido educativo y de referencia, la jugada de fondo suele ser dar la respuesta y monetizar la profundidad: ejemplos resueltos, datos, herramientas. Retener la conclusión genera suscripciones desde la irritación, y la irritación produce bajas.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns — Harry Brignull", url: "https://deceptive.design/" },
        {
          label: "Directiva 2005/29/CE sobre prácticas comerciales desleales",
          url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj",
        },
        {
          label: "FTC — Bringing Dark Patterns to Light (2022)",
          url: "https://www.ftc.gov/reports/bringing-dark-patterns-light",
        },
      ],
    },
  },
  "forced-continuity": {
    en: {
      intro:
        "Forced continuity is the auto-renewal dark pattern: a free trial or introductory price quietly turns into a paid subscription because the user was never given a clear, timely reminder that the clock had run out. Unlike a roach motel, the trap is not the exit form - it is the absence of an exit decision. The card on file does the rest.",
      sections: [
        {
          heading: "How the mechanism actually works",
          paragraphs: [
            "The sequence is disarmingly simple. A user accepts a free trial with a card on file. The terms say the plan will renew unless cancelled before a date, but that sentence sits in grey text on the checkout screen, between a footnote and a terms link. No email arrives before the charge. On day eight the subscription begins and the first payment is taken silently.",
            "The design bet is that the user will remember, not the calendar. By the time the charge appears on a statement it is small enough to miss and already past the refund window, so the path of least resistance is to keep the plan until the user notices - or to let the customer forget for months.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "A streaming service that offers thirty days free and bills on day thirty when the only reminder is a line in the confirmation email. A design tool whose monthly plan renews on the same day as sign-up, so every year a large annual charge appears in January with no prior notice. A mobile app whose weekly trial is cancelled only from the app store settings, never from inside the app.",
            "A subtler version is the pre-charge reminder that exists but is engineered to be missed: a subject line that reads like a newsletter, a sender name that does not mention the product, or an email sent twelve hours before the payment.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Forced continuity leans on present bias and the default bias. The future charge is felt as abstract, while the card form is immediate. Once the deadline passes, inertia takes over: cancelling requires a fresh decision, and a small recurring fee is easy to rationalise. The pattern also exploits the sheer number of subscriptions people hold; no one audits them manually.",
            "In practice the business model depends on forgetting. Companies describe it as low-friction acquisition; the asymmetry is that the reminder, when it exists, is written for compliance rather than for the customer.",
          ],
        },
        {
          heading: "What the law says now",
          paragraphs: [
            "In the European Union, the Unfair Commercial Practices Directive treats a charge the consumer did not clearly agree to as a misleading or aggressive practice, and the Consumer Rights Directive requires explicit consent to any additional charge beyond the agreed payment. The Digital Services Act reinforces notice duties for subscription renewals.",
            "In the United States, the FTC's negative option rule, strengthened by the 2024 click-to-cancel amendments, requires clear disclosure of renewal terms, express informed consent before charging, a simple cancellation path at least as easy as sign-up, and an unambiguous reminder before a free trial converts. California's automatic renewal law adds similar notice requirements.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Send a renewal reminder with the exact date and amount at least seven days before every charge, and make it look like a billing notice, not marketing. Require an affirmative step to start a paid plan after a trial: when the trial ends, pause the account and ask the user to confirm the first payment.",
            "Put the renewal date and the one-click cancel link on the same settings screen, and confirm cancellation immediately with a receipt. A customer who stays after being reminded of the renewal is worth more than one who stays because the reminder was hidden.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "FTC - Negative Option Rule", url: "https://www.ftc.gov/legal-library/browse/rules/negative-option-rule" },
        { label: "FTC - Bringing Dark Patterns to Light (2022)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
        { label: "Directive 2005/29/EC on unfair commercial practices", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
    es: {
      intro:
        "La continuidad forzada es el patrón oscuro de la renovación automática: una prueba gratuita o un precio introductorio se convierte en silencio en una suscripción de pago porque al usuario nunca se le avisó de forma clara y puntual de que el plazo había vencido. A diferencia del roach motel, la trampa no es el formulario de salida: es la ausencia de una decisión de salida. La tarjeta guardada hace el resto.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "La secuencia es engañosamente simple. El usuario acepta una prueba gratis con tarjeta. Las condiciones dicen que el plan se renovará salvo cancelación antes de una fecha, pero esa frase está en gris en la pantalla de pago, entre una nota al pie y un enlace a los términos. No llega ningún correo antes del cargo. El día ocho empieza la suscripción y se toma silenciosamente el primer pago.",
            "La apuesta de diseño es que el usuario recuerde, no que el calendario avise. Cuando el cargo aparece en el extracto ya es pequeño como para pasarlo por alto y está fuera del plazo de devolución, así que lo más cómodo es mantener el plan hasta que el usuario lo note, o dejar que se olvide durante meses.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Un servicio de streaming que ofrece treinta días gratis y cobra el día treinta cuando el único recordatorio es una línea en el correo de confirmación. Una herramienta de diseño cuyo plan mensual se renueva el mismo día del alta, de modo que cada enero aparece un cargo anual elevado sin aviso previo. Una app móvil cuya prueba semanal solo se cancela desde los ajustes de la tienda, nunca dentro de la app.",
            "Una versión más sutil es el recordatorio previo al cargo que existe pero está diseñado para pasar desapercibido: un asunto que parece un boletín, un remitente que no nombra el producto o un correo enviado doce horas antes del pago.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "La continuidad forzada se apoya en el sesgo de presente y el sesgo por defecto. El cargo futuro se siente abstracto, mientras el formulario de tarjeta es inmediato. Una vez superado el plazo, manda la inercia: cancelar exige una decisión nueva, y una cuota pequeña es fácil de justificar. El patrón también explota la cantidad de suscripciones que acumula la gente; nadie las audita a mano.",
            "En la práctica el modelo de negocio depende del olvido. Las empresas lo presentan como adquisición de baja fricción; la asimetría es que el recordatorio, cuando existe, está escrito para cumplir la norma y no para avisar al cliente.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "En la Unión Europea, la Directiva sobre prácticas comerciales desleales considera engañoso o agresivo un cargo que el consumidor no aceptó con claridad, y la Directiva de derechos del consumidor exige consentimiento explícito para cualquier cargo adicional al pago acordado. El Reglamento de Servicios Digitales refuerza las obligaciones de aviso en renovaciones de suscripción.",
            "En Estados Unidos, la norma de opción negativa de la FTC, reforzada con las enmiendas click-to-cancel de 2024, exige informar con claridad de las condiciones de renovación, obtener consentimiento informado expreso antes de cobrar, ofrecer una vía de cancelación tan sencilla como el alta y enviar un recordatorio inequívoco antes de que una prueba gratuita se convierta en pago. La ley de renovación automática de California añade requisitos de aviso similares.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Envía un recordatorio de renovación con la fecha e importe exactos al menos siete días antes de cada cargo, y haz que parezca un aviso de facturación, no publicidad. Exige un paso afirmativo para pasar a un plan de pago tras la prueba: cuando esta termina, pausa la cuenta y pide al usuario confirmar el primer pago.",
            "Pon la fecha de renovación y el enlace de cancelación en un clic en la misma pantalla de ajustes, y confirma la cancelación al instante con un recibo. Un cliente que se queda tras recordarle la renovación vale más que uno que se queda porque el aviso estaba escondido.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "FTC - Negative Option Rule", url: "https://www.ftc.gov/legal-library/browse/rules/negative-option-rule" },
        { label: "FTC - Bringing Dark Patterns to Light (2022)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
        { label: "Directiva 2005/29/CE sobre prácticas comerciales desleales", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
  },
  "nagging": {
    en: {
      intro:
        "Nagging is the repeated request that refuses to take no for an answer. A newsletter pop-up on every page view, a permission prompt that returns the moment it is dismissed, a rating dialog that reappears after every session. Each ask is individually easy to refuse; the pattern is the deliberate decision to keep asking until refusal becomes more expensive than consent.",
      sections: [
        {
          heading: "How the mechanism actually works",
          paragraphs: [
            "Nagging works on a simple arithmetic of attrition. If ten percent of users accept a prompt the first time, repeating it on every visit, or moving the close button each time, harvests a second and third slice of the audience. The cost of saying no is paid by the user in clicks and attention; the cost of asking is paid by the product once.",
            "The pattern usually relies on three design choices: the request is triggered by an event the user cannot control (page load, scroll depth, app open), the refusal button is visually weaker or missing, and the frequency is set by the business rather than by the user. Some implementations re-ask after a fixed interval as short as a single session.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "A news site that opens a subscription or newsletter modal on every article, with the close control as a pale cross in a corner. A mobile game that asks for a five-star rating after every level, and after every dismissal. A browser or app that re-prompts for notification permission on each launch even after the user has said no, or that shows an in-app pre-prompt with a single affirmative button and a tiny skip link.",
            "Nagging also appears as repeated session timeouts, re-login walls, and repeated cookie banners that return on each page because the refusal is stored in a session cookie rather than a persistent preference.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "The main lever is cognitive fatigue: every request costs a micro-decision, and users who are trying to finish a task will eventually click the button that makes the prompt go away. Reactance - the instinct to resist pressure - is real, but it fades with repetition, especially when the request is framed as helpful.",
            "The secondary lever is misattributed compliance. A user who accepts after the fifth prompt has not changed their mind about the product; they have changed their mind about the cost of the dialog. The resulting consent is behaviourally real but not informed.",
          ],
        },
        {
          heading: "What the law says now",
          paragraphs: [
            "European data protection guidance is explicit: the EDPB's 2023 guidelines on dark patterns in social media interfaces name nagging as a pattern that invalidates consent because it impairs the user's freedom to choose. Repeatedly asking for consent that has been refused makes the refusal harder to sustain and therefore is not freely given under the GDPR.",
            "Consumer law adds a second layer. The Unfair Commercial Practices Directive can treat persistent, unwanted solicitations as aggressive practices, and the Digital Markets Act requires that giving and withdrawing consent be equally easy. App store policies increasingly prohibit re-prompting after a permission denial.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Ask once, remember the answer, and respect it across sessions and devices. Offer a visible, clearly labelled close control with the same contrast as the primary button, and never re-ask after an explicit no for at least several months - ideally never, unless the user opens the relevant settings themselves.",
            "Prefer contextual asks: a newsletter prompt after the reader has finished two articles, a rating prompt after a genuinely successful task, a permission prompt exactly when the feature that needs it is first used. If the request is ignored rather than refused, cap the frequency and let the user set it.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "EDPB - Guidelines 03/2022 on dark patterns in social media platform interfaces", url: "https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-03-2022-dark-patterns-social-media-platform-interfaces_en" },
        { label: "FTC - Bringing Dark Patterns to Light (2022)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
        { label: "Directive 2005/29/EC on unfair commercial practices", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
    es: {
      intro:
        "La insistencia repetitiva es la petición que se niega a aceptar un no. Un pop-up de newsletter en cada visita, un aviso de permisos que vuelve en cuanto se cierra, un diálogo de valoración que reaparece tras cada sesión. Cada petición es fácil de rechazar por separado; el patrón es la decisión deliberada de seguir preguntando hasta que negarse cueste más que aceptar.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "La insistencia funciona con una aritmética simple de desgaste. Si un diez por ciento de usuarios acepta un aviso la primera vez, repetirlo en cada visita, o mover el botón de cerrar cada vez, cosecha una segunda y una tercera parte de la audiencia. El coste de decir no lo paga el usuario en clics y atención; el de preguntar lo paga el producto una sola vez.",
            "El patrón suele apoyarse en tres decisiones de diseño: la petición se dispara con un evento que el usuario no controla (carga de página, scroll, abrir la app), el botón de rechazo es visualmente más débil o no existe, y la frecuencia la decide el negocio y no el usuario. Algunas implementaciones vuelven a preguntar tras un intervalo tan corto como una sola sesión.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Un diario que abre un modal de suscripción o newsletter en cada artículo, con el cierre como una equis pálida en una esquina. Un juego móvil que pide cinco estrellas tras cada nivel, y tras cada negativa. Un navegador o una app que vuelve a pedir permiso de notificaciones en cada arranque aunque el usuario ya haya dicho no, o que muestra un preaviso con un único botón afirmativo y un enlace de omitir diminuto.",
            "La insistencia también aparece como cierres de sesión repetidos, muros de re-login y banners de cookies que vuelven en cada página porque el rechazo se guarda en una cookie de sesión en lugar de en una preferencia persistente.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "La palanca principal es la fatiga cognitiva: cada petición cuesta una microdecisión, y quien intenta terminar una tarea acabará pulsando el botón que haga desaparecer el aviso. La reactancia -el instinto de resistir la presión- es real, pero se agota con la repetición, sobre todo cuando la petición se presenta como ayuda.",
            "La palanca secundaria es la conformidad mal atribuida. Quien acepta en la quinta petición no ha cambiado de opinión sobre el producto; ha cambiado de opinión sobre el coste del diálogo. Ese consentimiento es real en términos de conducta, pero no es informado.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "La guía europea de protección de datos es explícita: las directrices del EDPB de 2023 sobre patrones oscuros en interfaces de redes sociales nombran la insistencia como un patrón que invalida el consentimiento porque merma la libertad de elección. Preguntar una y otra vez por un consentimiento ya rechazado hace que el rechazo sea más difícil de sostener y, por tanto, no es libre según el RGPD.",
            "El derecho de consumo añade una segunda capa. La Directiva sobre prácticas comerciales desleales puede considerar agresivas las solicitudes persistentes y no deseadas, y el Reglamento de Mercados Digitales exige que dar y retirar el consentimiento sea igual de fácil. Las políticas de las tiendas de apps prohíben cada vez más volver a pedir permiso tras una negativa.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Pregunta una vez, recuerda la respuesta y respétala en sesiones y dispositivos. Ofrece un control de cierre visible y bien etiquetado, con el mismo contraste que el botón principal, y no vuelvas a preguntar tras un no explícito durante al menos varios meses, idealmente nunca, salvo que el usuario abra los ajustes correspondientes.",
            "Prefiere peticiones contextuales: una newsletter después de que el lector haya terminado dos artículos, una valoración tras una tarea realmente completada, un permiso justo cuando se usa por primera vez la función que lo necesita. Si la petición se ignora en vez de rechazarse, limita la frecuencia y deja que el usuario la configure.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "EDPB - Directrices 03/2022 sobre patrones oscuros en interfaces de redes sociales", url: "https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-03-2022-dark-patterns-social-media-platform-interfaces_en" },
        { label: "FTC - Bringing Dark Patterns to Light (2022)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
        { label: "Directiva 2005/29/CE sobre prácticas comerciales desleales", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
  },
  "hidden-cancellation": {
    en: {
      intro:
        "Hidden cancellation is the quieter sibling of the roach motel: cancellation technically exists, but the interface hides the path to it. The exit is not blocked; it is buried under vague labels, nested settings, support-only workflows and links styled to look like something else. The user who gives up is not refusing to cancel - they simply never find the door.",
      sections: [
        {
          heading: "How the mechanism actually works",
          paragraphs: [
            "The pattern relies on information architecture as friction. The cancel action is placed in a submenu labelled Manage plan, or behind an account icon, or inside a help centre article rather than the billing page. When the user reaches it, the link may be grey, small, or worded as Pause billing rather than Cancel. In some products the only way to cancel is to contact support during business hours.",
            "The key move is a separation of finding from deciding. Companies that claim one-click cancellation can still make the one click require four correct guesses about where it lives. Each step has a plausible product reason - billing settings belong under account, help belongs in help - and each step lets a share of users drop out.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "A streaming plan whose cancellation lives under Account > Plan > Manage membership > Switch or cancel, never in the main navigation. A mobile app where the subscription page has a prominent Upgrade button and no visible cancel link until the user scrolls past the feature list. A SaaS tool whose help article sends users to a billing page that still does not mention cancellation.",
            "Also common: cancellation requires a live chat or phone call, or requires typing a reason before the final button appears, or only works on desktop while sign-up worked on mobile.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Hidden cancellation converts a clear intention into a search problem. The user starts with moderate motivation to cancel, loses confidence at every ambiguous label, and may conclude that cancellation is not offered online - which is sometimes exactly the message the flow is designed to send. Cognitive load and loss aversion then finish the job by making the current state feel safer than the unknown.",
            "Because the pattern hides rather than denies, companies can argue that cancellation exists in good faith. The ethical cost is that the interface is designed to produce a failure of completion, and the metric that looks like retention is often just confusion.",
          ],
        },
        {
          heading: "What the law says now",
          paragraphs: [
            "In the EU, the Digital Services Act requires online platforms to make cancellation available through the same medium used to subscribe, and the amended Consumer Rights Directive introduces a right to withdraw from digital contracts online without any additional steps. Unfair commercial practices rules catch flows whose obscurity materially distorts consumer choice.",
            "In the United States, the FTC's click-to-cancel rule requires that cancelling be at least as easy as signing up and that it be available through the same medium. It explicitly disallows requiring a phone call, a chat or an email when the user subscribed online.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Put a plainly labelled Cancel subscription link in account settings, above the fold, with the same visual weight as Change plan. If cancellation must include an offer, make the offer skippable in one action and never hide the final confirm behind it. Show the end date, any remaining balance and what the customer keeps after cancelling.",
            "After cancellation, send an immediate confirmation email and keep the account in read-only mode so data can be retrieved. The best retention metric is the share of customers who stay after seeing an honest cancel page, not the share who fail to find one.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "FTC - Negative Option Rule", url: "https://www.ftc.gov/legal-library/browse/rules/negative-option-rule" },
        { label: "FTC - Bringing Dark Patterns to Light (2022)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
        { label: "Directive 2005/29/EC on unfair commercial practices", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
    es: {
      intro:
        "La cancelación oculta es el hermano silencioso del roach motel: cancelar existe técnicamente, pero la interfaz esconde el camino. La salida no está bloqueada; está enterrada bajo etiquetas vagas, ajustes anidados, flujos que solo pasan por soporte y enlaces con aspecto de otra cosa. Quien se rinde no se niega a cancelar: simplemente nunca encuentra la puerta.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "El patrón se apoya en la arquitectura de la información como fricción. La acción de cancelar vive en un submenú llamado Gestionar plan, o detrás de un icono de cuenta, o dentro de un artículo del centro de ayuda en lugar de la página de facturación. Al llegar, el enlace puede ser gris, pequeño o hablar de Pausar facturación en vez de Cancelar. En algunos productos solo se cancela contactando con soporte en horario comercial.",
            "El movimiento clave es separar encontrar de decidir. Una empresa que promete cancelación en un clic puede seguir exigiendo cuatro conjeturas correctas sobre dónde está ese clic. Cada paso tiene una excusa de producto plausible -la facturación va en la cuenta, la ayuda va en ayuda- y cada paso deja por el camino a una parte de los usuarios.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Un plan de streaming cuya cancelación vive en Cuenta > Plan > Gestionar membresía > Cambiar o cancelar, nunca en la navegación principal. Una app móvil cuya página de suscripción tiene un botón destacado de Mejorar y ningún enlace de cancelar visible hasta pasar la lista de funciones. Una herramienta SaaS cuyo artículo de ayuda remite a una página de facturación que sigue sin mencionar la cancelación.",
            "También es común que cancelar exija un chat en vivo o una llamada, o escribir un motivo antes de que aparezca el botón final, o que solo funcione en escritorio mientras el alta funcionaba en el móvil.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "La cancelación oculta convierte una intención clara en un problema de búsqueda. El usuario empieza con motivación moderada para irse, pierde confianza en cada etiqueta ambigua y puede concluir que no hay cancelación online, que es a veces exactamente el mensaje que el flujo quiere transmitir. La carga cognitiva y la aversión a la pérdida rematan haciendo que el estado actual parezca más seguro que lo desconocido.",
            "Como el patrón esconde en lugar de negar, las empresas pueden alegar que la cancelación existe de buena fe. El coste ético es que la interfaz está diseñada para provocar un fallo de finalización, y la métrica que parece retención suele ser simple confusión.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "En la UE, el Reglamento de Servicios Digitales exige a las plataformas online ofrecer la cancelación por el mismo medio usado para suscribirse, y la Directiva de derechos del consumidor modificada introduce el derecho a desistir de contratos digitales online sin pasos adicionales. Las normas de prácticas desleales alcanzan los flujos cuya oscuridad distorsiona materialmente la elección.",
            "En Estados Unidos, la norma click-to-cancel de la FTC exige que cancelar sea al menos tan fácil como suscribirse y que esté disponible por el mismo medio. Prohíbe expresamente exigir llamada, chat o correo cuando el usuario se suscribió online.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Pon un enlace claramente etiquetado de Cancelar suscripción en los ajustes de cuenta, visible sin hacer scroll, con el mismo peso visual que Cambiar plan. Si la cancelación incluye una oferta, hazla omitible en una sola acción y no escondas nunca la confirmación final detrás de ella. Muestra la fecha de fin, el saldo pendiente y qué conserva el cliente tras cancelar.",
            "Tras cancelar, envía un correo de confirmación inmediato y deja la cuenta en modo solo lectura para poder recuperar los datos. La mejor métrica de retención es la proporción de clientes que se quedan después de ver una página de cancelación honesta, no la que no consigue encontrarla.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "FTC - Negative Option Rule", url: "https://www.ftc.gov/legal-library/browse/rules/negative-option-rule" },
        { label: "FTC - Bringing Dark Patterns to Light (2022)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
        { label: "Directiva 2005/29/CE sobre prácticas comerciales desleales", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
  },
  "preselected-options": {
    en: {
      intro:
        "Preselected options are choices the interface has already made on the user's behalf. The upgraded plan, the insurance add-on, the marketing consent box, the seat selection and the annual billing toggle all arrive ticked. The user can in principle untick them, which is what makes the pattern deniable - and the default, not the user, that decides.",
      sections: [
        {
          heading: "How the mechanism actually works",
          paragraphs: [
            "Defaults exploit a simple behavioural fact: most people accept the state in front of them. Changing a pre-ticked box requires noticing it, understanding its consequence and taking an action, while leaving it alone requires nothing. Studies of organ donation and retirement savings show how strongly defaults shape outcomes even when alternatives are easy to choose.",
            "The pattern adds a second layer in commercial settings. Preselected extras are often styled to blend into the form, placed below the fold, or phrased in double negatives. The total price shown at the top does not include them until the next step. The user reads the first number, clicks continue, and the default becomes a purchase.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "A checkout with travel insurance, SMS updates or a donation to charity ticked by default. A sign-up form where the privacy policy checkbox is pre-ticked or where marketing consent is bundled into accepting the terms. A pricing page defaulting to annual billing with a large discount badge while monthly is unselected and dimmed. A hotel booking flow that includes breakfast or airport transfer as a checked extra.",
            "Cookie banners are the most common case of all: non-essential categories switched on before the user has done anything, with the only visible action being Accept all.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Default bias and status-quo bias do most of the work, helped by cognitive load and the anchoring effect of the headline price. A preselected extra is psychologically close to free at the moment of choice, and the cost only becomes visible later on the invoice, when it is attributed to the product rather than to the default.",
            "There is also a legitimacy effect: because the option is visible and technically changeable, teams describe it as transparent. The asymmetry is effort - one party designed the default, the other has to fight it.",
          ],
        },
        {
          heading: "What the law says now",
          paragraphs: [
            "For consent, the bar is explicit. GDPR requires a clear affirmative action, so pre-ticked boxes do not count; the Court of Justice held in Planet49 (C-673/17) that a pre-ticked checkbox is not valid consent to cookies. The EDPB's dark patterns guidelines list preselected options as invalid consent.",
            "For purchases, the Consumer Rights Directive requires that optional extras be accepted explicitly and not by default, and US rules treat pre-checked recurring charges without informed consent as negative option billing violations. The Digital Services Act bans misleading interface design on regulated platforms, including defaults that distort free choice.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "Start every optional choice empty, and let the user opt in to extras and marketing. If a default is genuinely necessary - a clearly relevant shipping option, for instance - choose the minimum-cost option and state why it is selected. Show the full total including all selected extras before the payment step, and make annual and monthly pricing equally visible.",
            "For consent, use separate, unticked checkboxes for terms, analytics and marketing, with plain-language labels. Acceptance rates will fall; that drop is the difference between a choice made and a choice harvested.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "CJEU - Planet49 (C-673/17)", url: "https://curia.europa.eu/juris/liste.jsf?num=C-673/17" },
        { label: "EDPB - Guidelines 03/2022 on dark patterns", url: "https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-03-2022-dark-patterns-social-media-platform-interfaces_en" },
        { label: "Directive 2005/29/EC on unfair commercial practices", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
    es: {
      intro:
        "Las opciones preseleccionadas son decisiones que la interfaz ya ha tomado en nombre del usuario. El plan superior, el seguro adicional, la casilla de consentimiento de marketing, la elección de asiento y el interruptor de facturación anual llegan marcados. En principio se pueden desmarcar, y eso hace que el patrón sea negable; en la práctica decide el valor por defecto, no el usuario.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "Los valores por defecto explotan un hecho conductual simple: la mayoría de la gente acepta el estado que tiene delante. Cambiar una casilla premarcada exige fijarse, entender la consecuencia y actuar; dejarla igual no exige nada. Los estudios sobre donación de órganos y ahorro para la jubilación muestran hasta qué punto los valores por defecto moldean los resultados aunque las alternativas sean fáciles de elegir.",
            "En entornos comerciales el patrón añade una segunda capa. Los extras preseleccionados se disfrazan en el formulario, se colocan bajo el pliegue o se redactan con dobles negativas. El precio total que se ve arriba no los incluye hasta el paso siguiente. El usuario lee la primera cifra, pulsa continuar y el valor por defecto se convierte en compra.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Un pago con seguro de viaje, avisos por SMS o una donación benéfica marcados por defecto. Un formulario de registro donde la casilla de privacidad llega premarcada o el consentimiento de marketing va incluido en aceptar los términos. Una página de precios que elige la facturación anual con una insignia de descuento grande mientras la mensual está sin seleccionar y apagada. Un flujo de reserva de hotel que incluye desayuno o traslado como extra marcado.",
            "Los banners de cookies son el caso más común de todos: categorías no esenciales activadas antes de que el usuario haga nada, con la única acción visible de Aceptar todo.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "El sesgo por defecto y el sesgo de statu quo hacen casi todo el trabajo, ayudados por la carga cognitiva y el anclaje del precio principal. Un extra preseleccionado se siente casi gratis en el momento de elegir, y el coste solo aparece después en la factura, cuando se atribuye al producto y no al valor por defecto.",
            "Hay además un efecto de legitimidad: como la opción es visible y técnicamente modificable, los equipos lo describen como transparencia. La asimetría está en el esfuerzo: una parte diseñó el valor por defecto y la otra tiene que pelearse con él.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "En materia de consentimiento, el listón es explícito. El RGPD exige una acción afirmativa clara, así que las casillas premarcadas no valen; el Tribunal de Justicia de la UE sentenció en Planet49 (C-673/17) que una casilla premarcada no es consentimiento válido para cookies. Las directrices del EDPB sobre patrones oscuros citan la preselección como consentimiento inválido.",
            "En compras, la Directiva de derechos del consumidor exige que los extras opcionales se acepten de forma explícita y no por defecto, y las normas estadounidenses tratan los cargos recurrentes premarcados sin consentimiento informado como infracciones de opción negativa. El Reglamento de Servicios Digitales prohíbe interfaces engañosas en plataformas reguladas, incluidos valores por defecto que distorsionan la elección libre.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Empieza cada elección opcional en vacío y deja que el usuario active extras y marketing. Si un valor por defecto es realmente necesario -por ejemplo, una opción de envío claramente relevante-, elige la de menor coste y explica por qué está seleccionada. Muestra el total completo con todos los extras seleccionados antes del pago y da la misma visibilidad al precio anual y al mensual.",
            "Para el consentimiento, usa casillas separadas y desmarcadas para términos, analítica y marketing, con etiquetas en lenguaje claro. Las tasas de aceptación bajarán; esa caída es la diferencia entre una elección tomada y una elección cosechada.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "TJUE - Planet49 (C-673/17)", url: "https://curia.europa.eu/juris/liste.jsf?num=C-673/17" },
        { label: "EDPB - Directrices 03/2022 sobre patrones oscuros", url: "https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-03-2022-dark-patterns-social-media-platform-interfaces_en" },
        { label: "Directiva 2005/29/CE sobre prácticas comerciales desleales", url: "https://eur-lex.europa.eu/eli/dir/2005/29/oj" },
      ],
    },
  },
  "autoplay-trap": {
    en: {
      intro:
        "The autoplay trap is a media interface that starts the next thing before the user has decided whether to stay. A video rolls into the next episode after a short countdown, a feed loads another clip the moment the current one ends, sound arrives before consent. Play buttons have become opt-out controls: the default is more content, and stopping requires a deliberate act.",
      sections: [
        {
          heading: "How the mechanism actually works",
          paragraphs: [
            "Autoplay removes the moment of decision. In a sequential interface, each item ends with a choice: continue or leave. Autoplay fills that gap with the next item and a countdown that is long enough to be noticed but not long enough to think. Clicking cancel is possible, but it is an extra action in a moment when attention has just been released.",
            "The pattern compounds through sequencing. Episodes are ordered so that the most engaging hook comes first, autoplay previews are cut to start with a climax, and the next video is loaded below the fold so that scrolling that far feels like continuing what was already happening. On some platforms the next item starts muted, then prompts the user to unmute - consent is requested for sound, not for the next twenty minutes of viewing.",
          ],
        },
        {
          heading: "Real examples",
          paragraphs: [
            "A streaming service that plays the next episode after a ten-second countdown and buries the cancel option in a corner. A short-video feed that auto-advances with no clear end, so every swipe restarts the loop. A news site where an article page starts an autoplaying video with sound, or where related videos autoplay in a sidebar. A music or podcast app that keeps playing a station after the chosen album ends.",
            "Also common: autoplaying carousels on homepages that move before a slide can be read, and live-stream pages that automatically tune into the next recommended stream when one ends.",
          ],
        },
        {
          heading: "Why it works",
          paragraphs: [
            "Autoplay exploits continuity and sunk attention. Once a video is playing, the cost of stopping feels higher than the cost of letting it run, and the next item inherits the attention earned by the previous one. Variable reward keeps users watching for the occasional strong clip, while the absence of a natural end removes the cue to leave.",
            "The effect for the business is measurable in watch time, which is why the pattern persists even when it harms sleep, concentration and user satisfaction. The metric rewards the trap and hides its cost in the time people spend regretting it.",
          ],
        },
        {
          heading: "What the law says now",
          paragraphs: [
            "Autoplay is not banned as such, but several rules touch it. The EU's Audiovisual Media Services Directive allows member states to require clear controls to stop autoplay and to protect minors, and the Digital Services Act requires recommender systems to offer at least one non-profiled option and to explain why content is recommended. Consumer law catches autoplay video with unconsented sound as an unwanted commercial communication.",
            "Accessibility rules also matter. WCAG requires that moving or auto-updating content lasting more than five seconds can be paused, stopped or hidden. A carousel or video that cannot be stopped fails that criterion regardless of jurisdiction.",
          ],
        },
        {
          heading: "The ethical alternative",
          paragraphs: [
            "End on an end card: when a video finishes, show what is next and wait for a click. If you keep autoplay, default it off, remember the user's preference, and make the cancel control as prominent as the countdown. Never start audio without an explicit action, and never auto-advance in a feed without a visible stop.",
            "Provide a session limit or a watch-time summary for long sessions, and order recommendations by relevance rather than by hook strength alone. The point is not to make leaving easy because leaving is good; it is to make staying a choice the user can actually make.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "WCAG 2.2 - Pause, Stop, Hide (2.2.2)", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
        { label: "Regulation (EU) 2022/2065 - Digital Services Act", url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj" },
        { label: "Directive (EU) 2018/1808 - Audiovisual Media Services", url: "https://eur-lex.europa.eu/eli/dir/2018/1808/oj" },
      ],
    },
    es: {
      intro:
        "La trampa de autoplay es una interfaz de medios que pone en marcha lo siguiente antes de que el usuario decida si se queda. Un vídeo enlaza con el siguiente episodio tras una cuenta atrás breve, un feed carga otro clip en cuanto termina el actual, el sonido llega antes que el consentimiento. El botón de reproducir se ha vuelto un control de exclusión: lo predeterminado es más contenido, y parar exige un acto deliberado.",
      sections: [
        {
          heading: "Cómo funciona el mecanismo",
          paragraphs: [
            "El autoplay elimina el momento de decidir. En una interfaz secuencial, cada pieza termina con una elección: seguir o irse. El autoplay llena ese hueco con la siguiente pieza y una cuenta atrás lo bastante larga para notarse y lo bastante corta para no pensar. Cancelar es posible, pero es una acción extra en un instante en que la atención acaba de soltarse.",
            "El patrón se multiplica con la secuencia. Los episodios se ordenan para que el gancho más fuerte vaya primero, los avances automáticos se cortan para empezar por el clímax y el siguiente vídeo se carga bajo el pliegue para que llegar hasta él se sienta como seguir lo que ya pasaba. En algunas plataformas lo siguiente arranca silenciado y luego pide activar el sonido: el consentimiento se pide para el audio, no para los próximos veinte minutos de visionado.",
          ],
        },
        {
          heading: "Ejemplos reales",
          paragraphs: [
            "Un servicio de streaming que reproduce el siguiente episodio tras diez segundos de cuenta atrás y esconde la opción de cancelar en una esquina. Un feed de vídeos cortos que avanza solo sin final claro, de modo que cada deslizamiento reinicia el bucle. Un diario cuya página de artículo arranca un vídeo con sonido, o cuyos vídeos relacionados se reproducen solos en una columna. Una app de música o pódcast que sigue con una emisora cuando acaba el álbum elegido.",
            "También es habitual el carrusel automático en portadas que se mueve antes de que se pueda leer una diapositiva, y las páginas de directo que sintonizan solas el siguiente canal recomendado cuando termina uno.",
          ],
        },
        {
          heading: "Por qué funciona",
          paragraphs: [
            "El autoplay explota la continuidad y la atención ya invertida. Cuando un vídeo ya se está reproduciendo, pararlo se siente más caro que dejarlo correr, y la siguiente pieza hereda la atención que ganó la anterior. La recompensa variable mantiene a la gente mirando por el clip ocasionalmente bueno, mientras la ausencia de un final natural elimina la señal para irse.",
            "Para el negocio el efecto se mide en tiempo de visionado, y por eso el patrón persiste aunque dañe el sueño, la concentración y la satisfacción. La métrica premia la trampa y esconde su coste en el tiempo que la gente pasa lamentándolo.",
          ],
        },
        {
          heading: "Qué dice la ley",
          paragraphs: [
            "El autoplay no está prohibido como tal, pero varias normas lo tocan. La Directiva europea de servicios de comunicación audiovisual permite a los Estados exigir controles claros para detener la reproducción automática y proteger a menores, y el Reglamento de Servicios Digitales obliga a los sistemas de recomendación a ofrecer al menos una opción no basada en perfiles y a explicar por qué se recomienda un contenido. El derecho de consumo considera comunicación comercial no deseada el vídeo que arranca con sonido sin consentimiento.",
            "Las reglas de accesibilidad también cuentan. La WCAG exige que el contenido en movimiento o que se actualiza solo durante más de cinco segundos se pueda pausar, detener u ocultar. Un carrusel o vídeo que no se puede parar incumple ese criterio sea cual sea la jurisdicción.",
          ],
        },
        {
          heading: "La alternativa ética",
          paragraphs: [
            "Termina en una tarjeta final: cuando acaba un vídeo, muestra qué viene después y espera un clic. Si mantienes el autoplay, que venga apagado por defecto, recuerda la preferencia del usuario y haz el control de cancelar tan visible como la cuenta atrás. Nunca inicies audio sin una acción explícita y no avances solo en un feed sin una parada visible.",
            "Ofrece un límite de sesión o un resumen de tiempo de visionado en sesiones largas, y ordena las recomendaciones por relevancia y no solo por fuerza del gancho. La idea no es facilitar irse porque irse sea bueno, sino hacer que quedarse sea una elección que el usuario pueda tomar de verdad.",
          ],
        },
      ],
      sources: [
        { label: "Deceptive Patterns - Harry Brignull", url: "https://deceptive.design/" },
        { label: "WCAG 2.2 - Pausar, detener, ocultar (2.2.2)", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
        { label: "Reglamento (UE) 2022/2065 - Reglamento de Servicios Digitales", url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj" },
        { label: "Directiva (UE) 2018/1808 - Servicios de comunicación audiovisual", url: "https://eur-lex.europa.eu/eli/dir/2018/1808/oj" },
      ],
    },
  },
};
