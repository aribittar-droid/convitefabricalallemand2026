/* Shared content for the Lallemand factory-visit invitation.
   Edit copy here once; all three directions read from it. */
window.INV = {
  brand: "LALLEMAND",
  tagline: "Soluções biológicas para a agricultura",

  kicker: "Convite especial",
  headline: "Visita à Fábrica",
  // short poetic line used as hero support
  lede: "A Lallemand tem o prazer de convidar você para conhecer de perto onde nascem nossos produtos biológicos.",
  experienceLine: "Uma experiência única para acompanhar, do micro-organismo ao campo, todo o processo de produção.",

  date: { day: "05", month: "Agosto", year: "2026", weekday: "Quarta-feira", full: "05 de agosto de 2026" },
  time: "08h30 às 16h00",
  city: "Piracicaba",
  state: "São Paulo · Brasil",
  venue: "Unidade Lallemand · Piracicaba/SP",

  highlights: [
    { t: "Linha de produção", d: "Tour guiado pelo coração da fábrica." },
    { t: "Laboratório vivo", d: "Microbiologia e controle de qualidade." },
    { t: "Especialistas", d: "Converse com quem desenvolve os produtos." },
    { t: "Networking", d: "Almoço com o time Lallemand e convidados." },
  ],

  agenda: {
    manha: [
      { time: "08h30", t: "Recepção e café de boas-vindas" },
      { time: "09h00", t: "Apresentação institucional Lallemand" },
      { time: "09h45", t: "Tour guiado pela linha de produção" },
      { time: "11h00", t: "Laboratório de microbiologia" },
    ],
    tarde: [
      { time: "12h30", t: "Almoço de networking" },
      { time: "14h00", t: "Painel técnico: bioinsumos no campo" },
      { time: "15h30", t: "Encerramento e café" },
    ],
  },

  rsvp: {
    title: "Confirme sua presença",
    note: "Vagas limitadas. Por favor, confirme até 25 de julho de 2026.",
    cta: "Confirmar pelo WhatsApp",
    // placeholder number — replace with the real RSVP line
    whatsapp: "5519999999999",
    message: "Olá! Confirmo minha presença na Visita à Fábrica Lallemand em 05/08/2026.",
  },

  footer: "Lallemand · Piracicaba/SP · 2026",
};
window.INV.waLink = "https://wa.me/" + window.INV.rsvp.whatsapp + "?text=" + encodeURIComponent(window.INV.rsvp.message);
