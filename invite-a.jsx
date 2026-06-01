/* Direction A — Editorial Clean
   Cream paper, deep green ink, elegant serif (Spectral) + grotesque body.
   Lots of whitespace, hairline rules. Corporate & refined. */
(function () {
  const G = "#15412B";       // deep forest green (ink/primary)
  const G2 = "#2E7D46";      // mid green (accent)
  const PAPER = "#F7F4EC";   // warm paper
  const LINE = "rgba(21,65,43,0.18)";
  const serif = "'Spectral', Georgia, serif";
  const sans = "'Hanken Grotesk', system-ui, sans-serif";

  function Rule() {
    return <div style={{ height: 1, background: LINE, width: "100%" }} />;
  }

  function InviteA() {
    const INV = window.INV;
    const [confirmed, setConfirmed] = React.useState(false);

    const label = {
      fontFamily: sans, fontSize: 11, letterSpacing: "0.28em",
      textTransform: "uppercase", fontWeight: 600, color: G2,
    };

    return (
      <div style={{
        fontFamily: sans, background: PAPER, color: G,
        width: "100%", padding: "44px 34px 38px",
        boxSizing: "border-box",
      }}>
        {/* Brand */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: sans, fontWeight: 700, letterSpacing: "0.34em", fontSize: 15, color: G }}>
            {INV.brand}
          </div>
          <div style={{ ...label, fontSize: 9.5, marginTop: 7, color: "rgba(21,65,43,0.55)", letterSpacing: "0.22em" }}>
            {INV.tagline}
          </div>
        </div>

        <div style={{ margin: "30px 0 26px" }}><Rule /></div>

        {/* Hero */}
        <div style={{ textAlign: "center" }}>
          <div style={label}>{INV.kicker}</div>
          <h1 style={{
            fontFamily: serif, fontWeight: 500, fontSize: 50, lineHeight: 1.02,
            margin: "16px 0 0", letterSpacing: "-0.01em", color: G,
          }}>
            Visita à<br /><em style={{ fontStyle: "italic", color: G2 }}>Fábrica</em>
          </h1>
          <p style={{
            fontFamily: serif, fontStyle: "italic", fontSize: 17, lineHeight: 1.5,
            color: "rgba(21,65,43,0.78)", margin: "20px auto 0", maxWidth: 320,
          }}>
            {INV.lede}
          </p>
        </div>

        {/* Photo */}
        <div style={{ margin: "30px 0 0", padding: 7, background: "#fff", border: `1px solid ${LINE}` }}>
          <image-slot id="a-hero" shape="rect" fit="cover" src="assets/hero-soft.png"
            placeholder="Arraste uma foto da fábrica"
            style={{ width: "100%", height: 230, display: "block" }}></image-slot>
        </div>
        <div style={{ ...label, fontSize: 9, textAlign: "center", marginTop: 10, color: "rgba(21,65,43,0.5)" }}>
          Onde a microbiologia vira solução
        </div>

        {/* Date block */}
        <div style={{ margin: "34px 0 0", textAlign: "center" }}>
          <Rule />
          <div style={{ display: "flex", alignItems: "stretch", justifyContent: "center", padding: "22px 0" }}>
            <div style={{ flex: 1, textAlign: "right", paddingRight: 18, alignSelf: "center" }}>
              <div style={{ ...label, color: G }}>{INV.date.weekday}</div>
              <div style={{ fontFamily: sans, fontSize: 13, color: "rgba(21,65,43,0.65)", marginTop: 6 }}>{INV.time}</div>
            </div>
            <div style={{ width: 1, background: LINE }} />
            <div style={{ flex: "0 0 auto", padding: "0 22px" }}>
              <div style={{ fontFamily: serif, fontSize: 64, lineHeight: 0.9, fontWeight: 500, color: G2 }}>{INV.date.day}</div>
            </div>
            <div style={{ width: 1, background: LINE }} />
            <div style={{ flex: 1, textAlign: "left", paddingLeft: 18, alignSelf: "center" }}>
              <div style={{ ...label, color: G }}>{INV.date.month}</div>
              <div style={{ fontFamily: sans, fontSize: 13, color: "rgba(21,65,43,0.65)", marginTop: 6 }}>{INV.date.year}</div>
            </div>
          </div>
          <Rule />
          <div style={{ fontFamily: serif, fontSize: 19, marginTop: 18, color: G }}>{INV.city}</div>
          <div style={{ ...label, fontSize: 10, marginTop: 7, color: "rgba(21,65,43,0.55)" }}>{INV.state}</div>
        </div>

        {/* Experience */}
        <div style={{ margin: "36px 0 0", textAlign: "center" }}>
          <p style={{ fontFamily: serif, fontSize: 17, lineHeight: 1.55, color: "rgba(21,65,43,0.82)", maxWidth: 330, margin: "0 auto" }}>
            {INV.experienceLine}
          </p>
        </div>

        {/* Highlights */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, marginTop: 30, background: LINE, border: `1px solid ${LINE}` }}>
          {INV.highlights.map((h, i) => (
            <div key={i} style={{ background: PAPER, padding: "20px 16px" }}>
              <div style={{ fontFamily: serif, fontSize: 15, fontWeight: 600, color: G }}>{h.t}</div>
              <div style={{ fontFamily: sans, fontSize: 12, lineHeight: 1.45, color: "rgba(21,65,43,0.65)", marginTop: 6 }}>{h.d}</div>
            </div>
          ))}
        </div>

        {/* Agenda */}
        <div style={{ marginTop: 38 }}>
          <div style={{ ...label, textAlign: "center", marginBottom: 20 }}>Programação do dia</div>
          {[["Manhã", INV.agenda.manha], ["Tarde", INV.agenda.tarde]].map(([t, rows], gi) => (
            <div key={gi} style={{ marginBottom: gi === 0 ? 22 : 0 }}>
              <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 17, color: G2, marginBottom: 10 }}>{t}</div>
              {rows.map((r, i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "9px 0", borderTop: `1px solid ${LINE}` }}>
                  <div style={{ fontFamily: sans, fontVariantNumeric: "tabular-nums", fontSize: 13, fontWeight: 600, color: G2, width: 46, flex: "0 0 auto" }}>{r.time}</div>
                  <div style={{ fontFamily: sans, fontSize: 13.5, color: G, lineHeight: 1.35 }}>{r.t}</div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* RSVP */}
        <div style={{ margin: "40px 0 0", textAlign: "center" }}>
          <Rule />
          <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 28, margin: "26px 0 0", color: G }}>{INV.rsvp.title}</h2>
          <p style={{ fontFamily: sans, fontSize: 13, lineHeight: 1.5, color: "rgba(21,65,43,0.65)", maxWidth: 290, margin: "12px auto 22px" }}>{INV.rsvp.note}</p>
          <a href={INV.waLink} target="_blank" rel="noopener" onClick={() => setConfirmed(true)}
            style={{
              display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none",
              background: confirmed ? "transparent" : G, color: confirmed ? G2 : PAPER,
              border: confirmed ? `1.5px solid ${G2}` : `1.5px solid ${G}`,
              fontFamily: sans, fontWeight: 600, fontSize: 14, letterSpacing: "0.02em",
              padding: "15px 30px", borderRadius: 2, transition: "all .2s",
            }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill={confirmed ? G2 : PAPER}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.4-.5c.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3a3 3 0 0 0-.9 2.2c0 1.3 1 2.6 1.1 2.7.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2z"/></svg>
            {confirmed ? "Presença confirmada" : INV.rsvp.cta}
          </a>
        </div>

        <div style={{ margin: "34px 0 0" }}><Rule /></div>
        <div style={{ ...label, fontSize: 9.5, textAlign: "center", marginTop: 18, color: "rgba(21,65,43,0.5)", letterSpacing: "0.2em" }}>{INV.footer}</div>
      </div>
    );
  }

  window.InviteA = InviteA;
})();
