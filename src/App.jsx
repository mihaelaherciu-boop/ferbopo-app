import { useState, useEffect } from "react";

const theme = {
  navy: "#0a1628",
  blue: "#1a3a6b",
  accent: "#c8a84b",
  accentLight: "#e8cc7a",
  cream: "#f5f0e8",
  text: "#1a1a2e",
  muted: "#6b7a99",
  white: "#ffffff",
  euBlue: "#003399",
};

const team = [
  { name: "Lavinia STAN", role: "ERA Chair Professor / Principal Investigator", initials: "LS", color: "#1a3a6b" },
  { name: "Ionela VLASE", role: "Deputy Manager", initials: "IV", color: "#2c5282" },
  { name: "Mihaela HERCIU", role: "Team Member", initials: "MH", color: "#2a4a7f" },
  { name: "Diane Paula Corina VANCEA", role: "Team Member", initials: "DV", color: "#1e3a5f" },
  { name: "Anca MANDRU", role: "Team Member", initials: "AM", color: "#243d6e" },
  { name: "Gréta Tímea BIRÓ", role: "Team Member", initials: "GB", color: "#1a3050" },
  { name: "Ștefan MORAR", role: "Team Member", initials: "ŞM", color: "#2d5a8e" },
  { name: "Ruxandra GUBERNAT", role: "Team Member", initials: "RG", color: "#1e4878" },
  { name: "Mihaela IVĂNESCU", role: "Team Member", initials: "MI", color: "#163460" },
];

const events = [
  { date: "03 Mar", time: "3:00–4:00 PM", title: "Gender in Leadership Roles", week: "Gender Equality Week 2026" },
  { date: "04 Mar", time: "3:00–4:00 PM", title: "Women in Politics", week: "Gender Equality Week 2026", hybrid: true },
  { date: "05 Mar", time: "3:00–4:00 PM", title: "Gender Equality in ULBS", week: "Gender Equality Week 2026" },
  { date: "05 Mar", time: "4:00–5:00 PM", title: "Religion and Atheist Education in Socialist Women's Magazines", week: "Gender Equality Week 2026" },
  { date: "05 Mar", time: "4:00–5:00 PM", title: "Negotiating Identity: Human Rights and Islam", week: "Gender Equality Week 2026" },
  { date: "05 Mar", time: "4:00–5:00 PM", title: "Run by Women, Managed by Men: Transnistria's Public Administration", week: "Gender Equality Week 2026" },
  { date: "06 Mar", time: "10:00 AM–2:00 PM", title: "Exhibition: Women Shaping Words and Worlds", week: "Gender Equality Week 2026" },
];

const news = [
  { date: "Feb 19, 2026", title: "Gender Equality Week at ULBS | 2–6 March 2026", category: "News", excerpt: "FERBOPO organises Gender Equality Week at the ULBS Library, bringing together researchers, students, and the wider community." },
  { date: "Jan 11, 2026", title: "Prof. Lavinia Stan Featured in International Interview for Nieuwe Revu on Religion and Society", category: "News", excerpt: "International media coverage on the intersection of religion and society." },
  { date: "Nov 26, 2025", title: "Weekly Research Meetings with ERA Chair Holder Lavinia Stan", category: "News", excerpt: "Regular knowledge-sharing sessions building the FERBOPO research community." },
  { date: "Jun 10, 2025", title: "ERA Chair Holder Lavinia Stan Delivered Keynote at IECS 2025", category: "News", excerpt: "Prof. Stan's keynote address at the International Economics Conference Sibiu." },
  { date: "May 31, 2025", title: "FERBOPO Roundtable on Advancing Gender Equality", category: "News", excerpt: "A roundtable discussion fostering dialogue on gender equality in academia." },
];

const results = [
  { category: "Publication", title: "Knowledge Production on Decolonial Feminism: Implications for Epistemic Politics", year: 2025 },
  { category: "Publication", title: "In Malaysia, Muslim Trans Women Find Their Own Paths", year: 2025 },
  { category: "Publication", title: "Roma Migration Intentions: An Aspirations–Capabilities Approach", year: 2025 },
  { category: "Publication", title: "Transitional Justice, Decolonization and the Romani Women: A Perspective", year: 2025 },
  { category: "Publication", title: "Post-communist Perspectives on Decolonial Feminism", year: 2025 },
  { category: "Publication", title: "Special Issue on Decolonial Feminism in Women's Studies International Forum", year: 2025 },
  { category: "Conference", title: "Factors Associated with the Intention to Emigrate Among Roma from Romania", year: 2025 },
  { category: "Conference", title: "Data Visualisation in Sociological Research Related to Aesthetic Labour", year: 2025 },
  { category: "Report", title: "Raport privind Egalitatea de Gen în ULBS: Perioada 2022–2025", year: 2025 },
  { category: "Guide", title: "Ghid privind Combaterea Discriminării și Hărțuirii în Mediul Universitar", year: 2024 },
  { category: "Publication", title: "Unlocking the Potential of the Decolonial Approach in Migration Studies", year: 2024 },
  { category: "Conference", title: "Using Cross-Disciplinarity in Religion and Politics: A View", year: 2024 },
];

const categoryColors = {
  Publication: { bg: "#e8f0fb", text: "#1a3a6b", dot: "#1a3a6b" },
  Conference: { bg: "#fef9e7", text: "#7d6608", dot: "#c8a84b" },
  Report: { bg: "#eaf7f1", text: "#1a5c3e", dot: "#27ae60" },
  Guide: { bg: "#fdebd0", text: "#7e5109", dot: "#e67e22" },
};

export default function FERBOPOApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [resultsFilter, setResultsFilter] = useState("All");
  const [safeAreaBottom, setSafeAreaBottom] = useState(0);

  useEffect(() => {
    // Handle safe area for notched iPhones
    const style = getComputedStyle(document.documentElement);
    const sab = parseInt(style.getPropertyValue('--sab') || '0');
    setSafeAreaBottom(sab || 0);
  }, []);

  const tabs = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "about", label: "About", icon: InfoIcon },
    { id: "events", label: "Events", icon: CalendarIcon },
    { id: "news", label: "News", icon: NewsIcon },
    { id: "results", label: "Results", icon: ResultsIcon },
    { id: "team", label: "Team", icon: TeamIcon },
    { id: "contact", label: "Contact", icon: ContactIcon },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      width: "100%",
      height: "100dvh",
      display: "flex",
      flexDirection: "column",
      background: theme.cream,
      overflow: "hidden",
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
    }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${theme.navy} 0%, ${theme.blue} 100%)`,
        padding: "env(safe-area-inset-top, 12px) 20px 14px",
        paddingTop: "max(env(safe-area-inset-top, 0px), 12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, background: theme.accent, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: theme.navy, fontWeight: 900, fontSize: 14, letterSpacing: -0.5 }}>F</span>
          </div>
          <div>
            <div style={{ color: theme.accentLight, fontSize: 19, fontWeight: 700, letterSpacing: 2, lineHeight: 1 }}>FERBOPO</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, letterSpacing: 1, textTransform: "uppercase", fontFamily: "sans-serif" }}>ERA Chair · Horizon Europe</div>
          </div>
        </div>
        <div style={{ background: "rgba(200,168,75,0.15)", border: `1px solid ${theme.accent}`, borderRadius: 20, padding: "4px 10px" }}>
          <span style={{ color: theme.accentLight, fontSize: 9, fontFamily: "sans-serif" }}>Grant #101184092</span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", WebkitOverflowScrolling: "touch" }}>
        {activeTab === "home" && <HomeScreen setActiveTab={setActiveTab} />}
        {activeTab === "about" && <AboutScreen />}
        {activeTab === "events" && <EventsScreen />}
        {activeTab === "news" && <NewsScreen />}
        {activeTab === "results" && <ResultsScreen filter={resultsFilter} setFilter={setResultsFilter} />}
        {activeTab === "team" && <TeamScreen />}
        {activeTab === "contact" && <ContactScreen />}
      </div>

      {/* Bottom Nav */}
      <div style={{
        background: theme.navy,
        display: "flex",
        borderTop: `2px solid ${theme.accent}`,
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        flexShrink: 0,
      }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            padding: "8px 2px 6px", background: "none", border: "none", cursor: "pointer", gap: 2,
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: activeTab === tab.id ? theme.accent : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}>
              <tab.icon color={activeTab === tab.id ? theme.navy : "rgba(255,255,255,0.4)"} size={14} />
            </div>
            <span style={{
              color: activeTab === tab.id ? theme.accent : "rgba(255,255,255,0.4)",
              fontSize: 8, fontFamily: "sans-serif", letterSpacing: 0.3,
            }}>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ setActiveTab }) {
  return (
    <div>
      <div style={{
        background: `linear-gradient(160deg, ${theme.navy} 0%, #1e3d7a 60%, #2a5090 100%)`,
        padding: "28px 24px 32px", position: "relative", overflow: "hidden",
      }}>
        {[240, 180, 120].map((size, i) => (
          <div key={i} style={{
            position: "absolute", right: -size / 3, top: -size / 4,
            width: size, height: size, borderRadius: "50%",
            border: `1px solid rgba(200,168,75,${0.06 + i * 0.04})`,
          }} />
        ))}
        <div style={{ position: "relative" }}>
          <div style={{ color: theme.accentLight, fontSize: 11, fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, opacity: 0.8 }}>
            Lucian Blaga University of Sibiu
          </div>
          <h1 style={{ color: theme.white, fontSize: 21, margin: "0 0 6px", lineHeight: 1.25, fontWeight: 700 }}>
            Fostering Excellence in Research on
          </h1>
          <h1 style={{ color: theme.accentLight, fontSize: 21, margin: "0 0 16px", lineHeight: 1.25, fontWeight: 700, fontStyle: "italic" }}>
            State–Church–Body Politics
          </h1>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 13, lineHeight: 1.6, margin: 0, fontFamily: "sans-serif" }}>
            An EU-funded ERA Chair project creating a pocket of excellence in social sciences at ULBS.
          </p>
        </div>
      </div>

      <div style={{ padding: "20px 20px 0" }}>
        <div style={{
          background: theme.white, borderRadius: 12, padding: "14px 16px",
          display: "flex", alignItems: "center", gap: 12,
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)", marginBottom: 20,
        }}>
          <div style={{ width: 40, height: 40, background: theme.euBlue, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 20 }}>⭐</div>
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.muted, marginBottom: 2 }}>Funded by the European Union</div>
            <div style={{ fontFamily: "sans-serif", fontSize: 12, color: theme.text, fontWeight: 600 }}>Horizon Europe · ERA Chairs</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
          {[{ value: "9", label: "Researchers" }, { value: "12+", label: "Publications" }, { value: "2026", label: "Active" }].map(stat => (
            <div key={stat.label} style={{ background: theme.white, borderRadius: 12, padding: "14px 8px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: theme.blue, lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontFamily: "sans-serif", fontSize: 10, color: theme.muted, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 20 }}>
          <SectionTitle>Upcoming Events</SectionTitle>
          <div style={{
            background: `linear-gradient(135deg, ${theme.navy} 0%, ${theme.blue} 100%)`,
            borderRadius: 14, padding: "16px", position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", right: -20, top: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(200,168,75,0.1)" }} />
            <div style={{ fontFamily: "sans-serif", fontSize: 10, color: theme.accentLight, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>2–6 March 2026</div>
            <div style={{ color: theme.white, fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Gender Equality Week</div>
            <div style={{ fontFamily: "sans-serif", color: "rgba(255,255,255,0.65)", fontSize: 12, marginBottom: 12 }}>ULBS Library · 7 sessions</div>
            <button onClick={() => setActiveTab("events")} style={{
              background: theme.accent, color: theme.navy, border: "none", borderRadius: 20,
              padding: "7px 18px", fontFamily: "sans-serif", fontSize: 11, fontWeight: 700, cursor: "pointer",
            }}>View All Events →</button>
          </div>
        </div>

        <div style={{ marginBottom: 28 }}>
          <SectionTitle>Research Focus</SectionTitle>
          {[
            { icon: "⚖️", title: "State & Church Relations", desc: "Exploring governance and religion intersections" },
            { icon: "♀️", title: "Body Politics & Gender", desc: "Feminist and decolonial perspectives" },
            { icon: "🌍", title: "Diversity, Equity & Inclusion", desc: "Advancing DEI in social sciences" },
          ].map(item => (
            <div key={item.title} style={{
              background: theme.white, borderRadius: 12, padding: "12px 14px",
              display: "flex", alignItems: "center", gap: 12,
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)", marginBottom: 8,
            }}>
              <span style={{ fontSize: 24 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 2 }}>{item.title}</div>
                <div style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.muted }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutScreen() {
  return (
    <div style={{ padding: "20px 20px 28px" }}>
      <PageTitle>About FERBOPO</PageTitle>
      <div style={{ background: `linear-gradient(135deg, ${theme.navy}, ${theme.blue})`, borderRadius: 14, padding: "20px", marginBottom: 20, color: theme.white }}>
        <div style={{ fontSize: 11, fontFamily: "sans-serif", color: theme.accentLight, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Full Name</div>
        <div style={{ fontSize: 14, lineHeight: 1.5, fontStyle: "italic" }}>Fostering Excellence in Research on State–Church–Body Politics</div>
      </div>
      <Section title="Scope of the Project">
        <p style={bodyText}>FERBOPO aims to build a new research group at <strong>Lucian Blaga University of Sibiu (ULBS)</strong> focused on the complex relationship between State, Church and Body Politics, fostering excellence in social sciences and better integrating ULBS into the European Research Area (ERA).</p>
        <p style={bodyText}>ULBS created a CHAIR position for <strong>Professor Lavinia STAN</strong> from St. Francis Xavier University (Canada), whose expertise in government, religion, economics and epistemology will foster decolonial feminist thinking and institutionalise Gender Studies in Romania.</p>
      </Section>
      <Section title="Main Objective">
        <div style={{ background: "#eef2fb", borderLeft: `4px solid ${theme.blue}`, borderRadius: "0 10px 10px 0", padding: "14px 16px", marginBottom: 8 }}>
          <p style={{ ...bodyText, margin: 0, color: theme.blue, fontWeight: 600, fontStyle: "italic" }}>"To create a 'pocket of excellence' at ULBS by attracting outstanding scientists with internationally mobile academic careers."</p>
        </div>
      </Section>
      <Section title="Impact Areas">
        {["Advancing (de)colonial feminist thinking", "Institutionalisation of Gender Studies in Romania", "Increasing excellent research staff at ULBS", "Improving capability to attract competitive research funding", "Implementing institutional reforms aligned with ERA priorities", "Facilitating the Gender Equality Plan (GEP)"].map((item, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: theme.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
              <span style={{ color: theme.navy, fontSize: 10, fontFamily: "sans-serif", fontWeight: 700 }}>✓</span>
            </div>
            <span style={{ ...bodyText, margin: 0 }}>{item}</span>
          </div>
        ))}
      </Section>
      <div style={{ background: theme.white, borderRadius: 12, padding: "14px 16px", display: "flex", gap: 10, alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ fontSize: 28 }}>🇪🇺</div>
        <div>
          <div style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.muted }}>EU Horizon Europe · ERA Chairs</div>
          <div style={{ fontFamily: "sans-serif", fontSize: 12, fontWeight: 600, color: theme.text }}>Grant Agreement No. 101184092</div>
        </div>
      </div>
    </div>
  );
}

function EventsScreen() {
  const groupedEvents = events.reduce((acc, ev) => {
    if (!acc[ev.date]) acc[ev.date] = [];
    acc[ev.date].push(ev);
    return acc;
  }, {});

  return (
    <div style={{ padding: "20px 20px 28px" }}>
      <PageTitle>Events</PageTitle>
      <div style={{ background: `linear-gradient(135deg, ${theme.navy}, ${theme.blue})`, borderRadius: 14, padding: "16px", marginBottom: 24 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.accentLight, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Featured Event Series</div>
        <div style={{ color: theme.white, fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Gender Equality Week 2026</div>
        <div style={{ fontFamily: "sans-serif", color: "rgba(255,255,255,0.65)", fontSize: 12 }}>2–6 March 2026 · ULBS Library, Sibiu</div>
      </div>
      {Object.entries(groupedEvents).map(([date, dayEvents]) => (
        <div key={date} style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div style={{ background: theme.navy, color: theme.accentLight, borderRadius: 8, padding: "6px 12px", fontFamily: "sans-serif", fontSize: 12, fontWeight: 700 }}>{date}</div>
            <div style={{ flex: 1, height: 1, background: "#ddd" }} />
          </div>
          {dayEvents.map((ev, i) => (
            <div key={i} style={{ background: theme.white, borderRadius: 12, padding: "12px 14px", borderLeft: `3px solid ${theme.accent}`, boxShadow: "0 2px 6px rgba(0,0,0,0.06)", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.muted }}>{ev.time}</span>
                {ev.hybrid && <span style={{ background: "#e8f0fb", color: theme.blue, borderRadius: 10, padding: "2px 8px", fontFamily: "sans-serif", fontSize: 9, fontWeight: 600 }}>HYBRID</span>}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.text, lineHeight: 1.4 }}>{ev.title}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function NewsScreen() {
  return (
    <div style={{ padding: "20px 20px 28px" }}>
      <PageTitle>News & Media</PageTitle>
      {news.map((item, i) => (
        <div key={i} style={{ background: theme.white, borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", marginBottom: 14 }}>
          <div style={{ background: i === 0 ? `linear-gradient(135deg, ${theme.navy}, ${theme.blue})` : "#f8f6f2", padding: "14px 16px 10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ background: i === 0 ? "rgba(200,168,75,0.3)" : "#e8f0fb", color: i === 0 ? theme.accentLight : theme.blue, borderRadius: 10, padding: "2px 8px", fontFamily: "sans-serif", fontSize: 9, fontWeight: 700 }}>{item.category.toUpperCase()}</span>
              <span style={{ fontFamily: "sans-serif", fontSize: 10, color: i === 0 ? "rgba(255,255,255,0.5)" : theme.muted }}>{item.date}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: i === 0 ? theme.white : theme.text, lineHeight: 1.4 }}>{item.title}</div>
          </div>
          <div style={{ padding: "10px 16px 14px" }}>
            <p style={{ fontFamily: "sans-serif", fontSize: 12, color: theme.muted, margin: 0, lineHeight: 1.5 }}>{item.excerpt}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ResultsScreen({ filter, setFilter }) {
  const filters = ["All", "Publication", "Conference", "Report", "Guide"];
  const filtered = filter === "All" ? results : results.filter(r => r.category === filter);
  return (
    <div style={{ padding: "20px 20px 28px" }}>
      <PageTitle>Research Results</PageTitle>
      <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? theme.navy : theme.white, color: filter === f ? theme.accentLight : theme.muted,
            border: `1px solid ${filter === f ? theme.navy : "#ddd"}`, borderRadius: 20,
            padding: "6px 14px", fontFamily: "sans-serif", fontSize: 11, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
          }}>{f}</button>
        ))}
      </div>
      {filtered.map((item, i) => {
        const colors = categoryColors[item.category];
        return (
          <div key={i} style={{ background: theme.white, borderRadius: 12, padding: "12px 14px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)", display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors.dot, marginTop: 6, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 5 }}>
                <span style={{ background: colors.bg, color: colors.text, borderRadius: 8, padding: "2px 8px", fontFamily: "sans-serif", fontSize: 9, fontWeight: 700 }}>{item.category.toUpperCase()}</span>
                <span style={{ fontFamily: "sans-serif", fontSize: 9, color: theme.muted, padding: "2px 0" }}>{item.year}</span>
              </div>
              <div style={{ fontSize: 13, color: theme.text, lineHeight: 1.4, fontWeight: 500 }}>{item.title}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TeamScreen() {
  return (
    <div style={{ padding: "20px 20px 28px" }}>
      <PageTitle>Our Team</PageTitle>
      {team.map((member, i) => (
        <div key={i} style={{
          background: theme.white, borderRadius: 14, padding: "14px 16px",
          display: "flex", alignItems: "center", gap: 14,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 10,
          ...(i === 0 ? { border: `2px solid ${theme.accent}` } : {}),
        }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${member.color}, ${theme.accent})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: theme.white, fontSize: 14, fontWeight: 700, fontFamily: "sans-serif" }}>{member.initials}</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 2 }}>{member.name}</div>
            <div style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.muted }}>{member.role}</div>
          </div>
          {i === 0 && <div style={{ background: theme.accent, color: theme.navy, borderRadius: 8, padding: "3px 8px", fontFamily: "sans-serif", fontSize: 9, fontWeight: 700 }}>CHAIR</div>}
        </div>
      ))}
    </div>
  );
}

function ContactScreen() {
  return (
    <div style={{ padding: "20px 20px 28px" }}>
      <PageTitle>Contact Us</PageTitle>
      <div style={{ background: `linear-gradient(135deg, ${theme.navy}, ${theme.blue})`, borderRadius: 16, padding: "24px 20px", marginBottom: 20, textAlign: "center" }}>
        <div style={{ fontSize: 36, marginBottom: 12 }}>✉️</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontFamily: "sans-serif", fontSize: 12, marginBottom: 6 }}>Email</div>
        <a href="mailto:grant.ferbopo@ulbsibiu.ro" style={{ color: theme.accentLight, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>grant.ferbopo@ulbsibiu.ro</a>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {[
          { icon: "🔗", label: "LinkedIn", handle: "@ferbopo", url: "https://www.linkedin.com/company/ferbopo/" },
          { icon: "👥", label: "Facebook", handle: "@ferbopo", url: "https://www.facebook.com/ferbopo" },
        ].map(s => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer" style={{ flex: 1, background: theme.white, borderRadius: 14, padding: "16px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", textDecoration: "none" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontFamily: "sans-serif", fontWeight: 700, fontSize: 12, color: theme.text }}>{s.label}</div>
            <div style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.muted }}>{s.handle}</div>
          </a>
        ))}
      </div>
      <Section title="Institution">
        <div style={{ background: theme.white, borderRadius: 12, padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 4 }}>Lucian Blaga University of Sibiu</div>
          <div style={{ fontFamily: "sans-serif", fontSize: 12, color: theme.muted, lineHeight: 1.7 }}>
            Sibiu, România<br />
            <a href="https://www.ulbsibiu.ro" target="_blank" rel="noreferrer" style={{ color: theme.blue }}>www.ulbsibiu.ro</a>
          </div>
        </div>
      </Section>
      <div style={{ background: "#f0f4ff", borderRadius: 12, padding: "14px 16px", marginTop: 16, borderLeft: `3px solid ${theme.blue}` }}>
        <p style={{ fontFamily: "sans-serif", fontSize: 11, color: theme.muted, margin: 0, lineHeight: 1.6, fontStyle: "italic" }}>
          This project is funded by the European Union. Views expressed are those of the authors only and do not necessarily reflect those of the European Union or the European Research Executive Agency (REA).
        </p>
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: theme.text }}>{children}</span>
      <div style={{ flex: 1, height: 1, background: "#e0dbd0" }} />
    </div>
  );
}

function PageTitle({ children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: theme.navy, margin: "0 0 4px" }}>{children}</h2>
      <div style={{ width: 40, height: 3, background: theme.accent, borderRadius: 2 }} />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: theme.blue, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10, fontFamily: "sans-serif" }}>{title}</div>
      {children}
    </div>
  );
}

const bodyText = {
  fontFamily: "sans-serif", fontSize: 13, color: "#444", lineHeight: 1.6, marginBottom: 10,
};

function HomeIcon({ color, size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
}
function InfoIcon({ color, size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>;
}
function CalendarIcon({ color, size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>;
}
function NewsIcon({ color, size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z"/></svg>;
}
function ResultsIcon({ color, size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>;
}
function TeamIcon({ color, size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>;
}
function ContactIcon({ color, size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>;
}
