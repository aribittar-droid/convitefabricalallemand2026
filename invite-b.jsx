/* Direction B — Immersive Full-bleed
   Dark forest green, gold accents, a full-bleed photo hero with overlaid
   serif display (Libre Caslon). Dramatic, premium. */
(function () {
  const DARK = "#0E2A1C";    // deep green base
  const DARK2 = "#12331F";   // panel green
  const GOLD = "#C9A24B";    // brass/gold accent
  const CREAM = "#F2ECDD";   // warm off-white text
  const MUT = "rgba(242,236,221,0.62)";
  const HAIR = "rgba(201,162,75,0.30)";
  const disp = "'Libre Caslon Display', Georgia, serif";
  const sans = "'Archivo', system-ui, sans-serif";

  function InviteB() {
    const INV = window.INV;
    const [confirmed, setConfirmed] = React.useState(false);

    const kick = {
      fontFamily: sans, fontSize: 11, letterSpacing: "0.32em",
      textTransform: "uppercase", fontWeight: 600, color: GOLD,
    };

    return (
      <div style={{ fontFamily: sans, background: DARK, color: CREAM, width: "100%" }}>
        {/* HERO */}
        <div style={{ position: "relative", height: 600, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <image-slot id="b-hero" shape="rect" fit="cover" src="assets/hero-dark.png"
            placeholder="Arraste uma foto da fábrica"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}></image-slot>
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: `linear-gradient(180deg, rgba(14,42,28,0.55) 0%, rgba(14,42,28,0.15) 34%, rgba(14,42,28,0.85) 78%, ${DARK} 100%)`,
          }} />
          {/* top brand */}
          <div style={{ position: "relative", paddingTop: 28, textAlign: "center", pointerEvents: "none" }}>
            <div style={{ fontFamily: sans, fontWeight: 700, letterSpacing: "0.36em", fontSize: 14, color: CREAM }}>{INV.brand}</div>
            <div style={{ width: 30, height: 1, background: GOLD, margin: "12px auto 0" }} />
          </div>
          {/* bottom title */}
          <div style={{ position: "relative", marginTop: "auto", padding: "0 30px 36px", textAlign: "center", pointerEvents: "none" }}>
            <div style={kick}>{INV.kicker}</div>
            <h1 style={{ fontFamily: disp, fontWeight: 400, fontSize: 50, lineHeight: 1.04, margin: "16px 0 0", color: CREAM }}>
              Visita à Fábrica
            </h1>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 14, marginTop: 24 }}>
              <span style={{ width: 26, height: 1, background: HAIR }} />
              <span style={{ fontFamily: sans, fontSize: 12.5, letterSpacing: "0.14em", color: CREAM }}>{INV.date.full.toUpperCase()}</span>
              <span style={{ width: 26, height: 1, background: HAIR }} />
            </div>
          </div>
        </div>

        {/* BODY */}
        <div style={{ padding: "10px 32px 40px" }}>
          <p style={{ fontFamily: disp, fontSize: 21, lineHeight: 1.5, textAlign: "center", color: CREAM, margin: "18px auto 6px", maxWidth: 340 }}>
            {INV.lede}
          </p>

          {/* key facts */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", textAlign: "center", margin: "34px 0 0", border: `1px solid ${HAIR}` }}>
            {[["Data", INV.date.full], ["Horário", INV.time], ["Local", INV.city]].map(([l, v], i) => (
              <div key={i} style={{ padding: "18px 8px", borderLeft: i ? `1px solid ${HAIR}` : "none" }}>
                <div style={{ ...kick, fontSize: 9, letterSpacing: "0.2em" }}>{l}</div>
                <div style={{ fontFamily: disp, fontSize: 15, color: CREAM, marginTop: 8, lineHeight: 1.2 }}>{v}</div>
              </div>
            ))}
          </div>

          {/* experience */}
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <div style={kick}>A experiência</div>
            <p style={{ fontFamily: disp, fontSize: 20, lineHeight: 1.5, color: CREAM, margin: "16px auto 0", maxWidth: 340 }}>
              {INV.experienceLine}
            </p>
          </div>

          {/* highlights list */}
          <div style={{ marginTop: 30 }}>
            {INV.highlights.map((h, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "baseline", padding: "16px 0", borderTop: `1px solid ${HAIR}` }}>
                <div style={{ fontFamily: disp, fontSize: 18, color: GOLD, width: 30, flex: "0 0 auto" }}>{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 15, color: CREAM }}>{h.t}</div>
                  <div style={{ fontFamily: sans, fontSize: 12.5, color: MUT, marginTop: 3, lineHeight: 1.4 }}>{h.d}</div>
                </div>
              </div>
            ))}
          </div>

          {/* agenda */}
          <div style={{ marginTop: 42, background: DARK2, border: `1px solid ${HAIR}`, padding: "26px 24px" }}>
            <div style={{ ...kick, textAlign: "center", marginBottom: 22 }}>Programação</div>
            {[["Manhã", INV.agenda.manha], ["Tarde", INV.agenda.tarde]].map(([t, rows], gi) => (
              <div key={gi} style={{ marginTop: gi ? 22 : 0 }}>
                <div style={{ fontFamily: disp, fontSize: 17, color: GOLD, marginBottom: 8 }}>{t}</div>
                {rows.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, padding: "8px 0" }}>
                    <div style={{ fontFamily: sans, fontVariantNumeric: "tabular-nums", fontSize: 12.5, fontWeight: 700, color: GOLD, width: 44, flex: "0 0 auto" }}>{r.time}</div>
                    <div style={{ fontFamily: sans, fontSize: 13, color: CREAM, lineHeight: 1.35 }}>{r.t}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* RSVP */}
          <div style={{ textAlign: "center", marginTop: 44 }}>
            <h2 style={{ fontFamily: disp, fontWeight: 400, fontSize: 30, margin: 0, color: CREAM }}>{INV.rsvp.title}</h2>
            <p style={{ fontFamily: sans, fontSize: 12.5, lineHeight: 1.5, color: MUT, maxWidth: 290, margin: "12px auto 22px" }}>{INV.rsvp.note}</p>
            <a href={INV.waLink} target="_blank" rel="noopener" onClick={() => setConfirmed(true)}
              style={{
                display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none",
                background: confirmed ? "transparent" : GOLD, color: confirmed ? GOLD : DARK,
                border: `1.5px solid ${GOLD}`, fontFamily: sans, fontWeight: 700, fontSize: 14,
                letterSpacing: "0.02em", padding: "15px 30px", borderRadius: 999, transition: "all .2s",
              }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill={confirmed ? GOLD : DARK}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.4-.5c.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3a3 3 0 0 0-.9 2.2c0 1.3 1 2.6 1.1 2.7.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2z"/></svg>
              {confirmed ? "Presença confirmada" : INV.rsvp.cta}
            </a>
          </div>

          <div style={{ textAlign: "center", marginTop: 38 }}>
            <div style={{ width: 30, height: 1, background: GOLD, margin: "0 auto 16px" }} />
            <div style={{ ...kick, fontSize: 9, letterSpacing: "0.2em", color: MUT }}>{INV.footer}</div>
          </div>
        </div>
      </div>
    );
  }

  window.InviteB = InviteB;
})();
