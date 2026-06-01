/* Direction C — Bio / Scientific Modern
   Light mint paper, bold grotesque (Schibsted) + mono labels (Space Mono).
   Petri-dish / colony motifs, specimen-card framing. Graphic & modern. */
(function () {
  const INK = "#14301F";     // near-black green
  const G = "#1F6B3B";       // primary green
  const LIME = "#7FB23A";    // bright leaf accent
  const PAPER = "#F2F6EE";   // light mint paper
  const CARD = "#FFFFFF";
  const LINE = "rgba(20,48,31,0.14)";
  const MUT = "rgba(20,48,31,0.55)";
  const disp = "'Schibsted Grotesk', system-ui, sans-serif";
  const mono = "'Space Mono', ui-monospace, monospace";
  const sans = "'Hanken Grotesk', system-ui, sans-serif";

  // colony / petri motif
  function Petri({ size = 120, color = G }) {
    const dots = [[38, 30, 5], [70, 44, 8], [52, 70, 4], [80, 78, 6], [30, 62, 3], [62, 26, 3], [86, 56, 3]];
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" style={{ display: "block" }}>
        <circle cx="60" cy="60" r="56" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
        <circle cx="60" cy="60" r="48" fill="none" stroke={color} strokeWidth="0.8" opacity="0.25" strokeDasharray="2 4" />
        {dots.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={d[2]} fill={color} opacity={0.18 + (i % 3) * 0.12} />)}
      </svg>
    );
  }

  function MonoTag({ children, c = MUT }) {
    return <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.04em", color: c }}>{children}</span>;
  }

  function InviteC() {
    const INV = window.INV;
    const [confirmed, setConfirmed] = React.useState(false);
    const dotBg = "radial-gradient(rgba(31,107,59,0.07) 1.4px, transparent 1.4px)";

    return (
      <div style={{ fontFamily: sans, background: PAPER, backgroundImage: dotBg, backgroundSize: "16px 16px", color: INK, width: "100%" }}>
        {/* top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 26px", borderBottom: `1px solid ${LINE}` }}>
          <span style={{ fontFamily: disp, fontWeight: 800, letterSpacing: "0.04em", fontSize: 14, color: INK }}>{INV.brand}<span style={{ color: LIME }}>.</span></span>
          <MonoTag>BIO · PIRACICABA/SP</MonoTag>
        </div>

        <div style={{ padding: "30px 26px 40px" }}>
          {/* hero */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", right: -14, top: -8, opacity: 0.9 }}><Petri size={108} color={G} /></div>
            <MonoTag c={G}>[ CONVITE_2026 ]</MonoTag>
            <h1 style={{ fontFamily: disp, fontWeight: 800, fontSize: 52, lineHeight: 0.96, letterSpacing: "-0.02em", margin: "14px 0 0", color: INK }}>
              Visita à<br />Fábrica<span style={{ color: LIME }}>.</span>
            </h1>
            <p style={{ fontFamily: sans, fontSize: 15, lineHeight: 1.5, color: MUT, margin: "20px 0 0", maxWidth: 320 }}>
              {INV.lede}
            </p>
          </div>

          {/* specimen card */}
          <div style={{ marginTop: 30, background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <MonoTag c={G}>AMOSTRA — LINHA DE PRODUÇÃO</MonoTag>
              <MonoTag>#LAL-2026</MonoTag>
            </div>
            <image-slot id="c-hero" shape="rounded" radius="10" fit="cover" src="assets/hero-soft.png"
              placeholder="Arraste uma foto da fábrica"
              style={{ width: "100%", height: 220, display: "block" }}></image-slot>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
              <MonoTag>LAT -22.72</MonoTag>
              <MonoTag>LON -47.64</MonoTag>
              <MonoTag c={G}>● ATIVO</MonoTag>
            </div>
          </div>

          {/* date strip */}
          <div style={{ marginTop: 26, background: INK, borderRadius: 14, padding: "22px 22px", color: PAPER }}>
            <MonoTag c={LIME}>QUANDO</MonoTag>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 8 }}>
              <div style={{ fontFamily: disp, fontWeight: 800, fontSize: 56, lineHeight: 0.9, color: PAPER }}>{INV.date.day}</div>
              <div style={{ paddingBottom: 6 }}>
                <div style={{ fontFamily: disp, fontWeight: 700, fontSize: 20, color: PAPER }}>{INV.date.month} {INV.date.year}</div>
                <div style={{ fontFamily: sans, fontSize: 12.5, color: "rgba(242,246,238,0.6)", marginTop: 2 }}>{INV.date.weekday} · {INV.time}</div>
              </div>
            </div>
          </div>

          {/* experience */}
          <div style={{ marginTop: 38 }}>
            <MonoTag c={G}>// A EXPERIÊNCIA</MonoTag>
            <p style={{ fontFamily: disp, fontWeight: 600, fontSize: 22, lineHeight: 1.3, color: INK, margin: "12px 0 0" }}>
              {INV.experienceLine}
            </p>
          </div>

          {/* highlights */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 22 }}>
            {INV.highlights.map((h, i) => (
              <div key={i} style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 12, padding: "16px 14px" }}>
                <MonoTag c={LIME}>{String(i + 1).padStart(2, "0")}</MonoTag>
                <div style={{ fontFamily: disp, fontWeight: 700, fontSize: 15, color: INK, marginTop: 8 }}>{h.t}</div>
                <div style={{ fontFamily: sans, fontSize: 12, lineHeight: 1.4, color: MUT, marginTop: 4 }}>{h.d}</div>
              </div>
            ))}
          </div>

          {/* agenda timeline */}
          <div style={{ marginTop: 38 }}>
            <MonoTag c={G}>// PROGRAMAÇÃO</MonoTag>
            <div style={{ marginTop: 16 }}>
              {[["MANHÃ", INV.agenda.manha], ["TARDE", INV.agenda.tarde]].map(([t, rows], gi) => (
                <div key={gi} style={{ marginTop: gi ? 18 : 0 }}>
                  <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.1em", color: LIME, fontWeight: 700, marginBottom: 8 }}>{t}</div>
                  {rows.map((r, i) => (
                    <div key={i} style={{ display: "flex", gap: 14, alignItems: "baseline", padding: "8px 0", borderTop: `1px solid ${LINE}` }}>
                      <div style={{ fontFamily: mono, fontSize: 12.5, fontWeight: 700, color: G, width: 50, flex: "0 0 auto" }}>{r.time}</div>
                      <div style={{ fontFamily: sans, fontSize: 13.5, color: INK, lineHeight: 1.35 }}>{r.t}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* RSVP */}
          <div style={{ marginTop: 40, background: G, borderRadius: 16, padding: "30px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: -30, bottom: -30, opacity: 0.5 }}><Petri size={120} color={LIME} /></div>
            <div style={{ position: "relative" }}>
              <h2 style={{ fontFamily: disp, fontWeight: 800, fontSize: 26, margin: 0, color: "#fff" }}>{INV.rsvp.title}</h2>
              <p style={{ fontFamily: sans, fontSize: 12.5, lineHeight: 1.5, color: "rgba(255,255,255,0.85)", maxWidth: 280, margin: "12px auto 22px" }}>{INV.rsvp.note}</p>
              <a href={INV.waLink} target="_blank" rel="noopener" onClick={() => setConfirmed(true)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none",
                  background: confirmed ? "rgba(255,255,255,0.15)" : "#fff", color: confirmed ? "#fff" : G,
                  border: "1.5px solid #fff", fontFamily: disp, fontWeight: 700, fontSize: 14,
                  padding: "15px 28px", borderRadius: 999, transition: "all .2s",
                }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill={confirmed ? "#fff" : G}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.4-.5c.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3a3 3 0 0 0-.9 2.2c0 1.3 1 2.6 1.1 2.7.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2z"/></svg>
                {confirmed ? "Presença confirmada" : INV.rsvp.cta}
              </a>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, paddingTop: 16, borderTop: `1px solid ${LINE}` }}>
            <MonoTag>{INV.footer}</MonoTag>
            <MonoTag c={G}>●●●</MonoTag>
          </div>
        </div>
      </div>
    );
  }

  window.InviteC = InviteC;
})();
