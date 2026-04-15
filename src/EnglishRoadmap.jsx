import { useState } from "react";

const phases = [
  {
    id: 1,
    title: "Fase 1",
    subtitle: "Fondasi",
    duration: "Bulan 1–2",
    color: "#4ADE80",
    bg: "#052e16",
    icon: "🌱",
    description: "Bangun kebiasaan dan vocab dasar. Jangan terburu-buru.",
    skills: {
      reading: {
        goal: "Pahami kalimat sederhana tanpa translate tiap kata",
        steps: [
          "Baca 1 artikel pendek per hari di BBC Learning English (level beginner)",
          "Catat 5 kata baru per hari di buku kecil atau Notion",
          "Gunakan Google Translate / DeepL untuk kalimat yang susah — ini boleh di fase ini",
        ],
        platforms: [
          { name: "BBC Learning English", url: "bbc.co.uk/learningenglish", free: true },
          { name: "DeepL Translator", url: "deepl.com", free: true },
          { name: "Merriam-Webster", url: "merriam-webster.com", free: true },
        ],
      },
      writing: {
        goal: "Bisa nulis kalimat sederhana dengan grammar yang benar",
        steps: [
          "Mulai jurnal harian dalam bahasa Inggris — 3–5 kalimat saja",
          "Gunakan Grammarly untuk koreksi otomatis",
          "Copy struktur kalimat dari artikel yang kamu baca",
        ],
        platforms: [
          { name: "Grammarly", url: "grammarly.com", free: true },
          { name: "LanguageTool", url: "languagetool.org", free: true },
        ],
      },
      listening: {
        goal: "Terbiasa dengan suara dan ritme bahasa Inggris",
        steps: [
          "Nonton video YouTube dengan subtitle Indonesia dulu",
          "Rekomendasi channel: Traversy Media, Fireship (konten coding)",
          "Dengarkan podcast ringan: 6 Minute English (BBC)",
        ],
        platforms: [
          { name: "YouTube", url: "youtube.com", free: true },
          { name: "BBC 6 Minute English", url: "bbc.co.uk/learningenglish/english/features/6-minute-english", free: true },
          { name: "Spotify Podcast", url: "spotify.com", free: true },
        ],
      },
      speaking: {
        goal: "Belum wajib lancar, tapi mulai berani bicara sendiri",
        steps: [
          "Baca keras-keras artikel yang sudah kamu baca setiap hari (shadowing)",
          "Perkenalkan dirimu dalam bahasa Inggris di depan cermin tiap pagi",
          "Rekam suaramu sendiri, dengarkan dan perbaiki",
        ],
        platforms: [
          { name: "Elsa Speak", url: "elsaspeak.com", free: false },
          { name: "Kamera HP (rekam sendiri)", url: null, free: true },
        ],
      },
    },
  },
  {
    id: 2,
    title: "Fase 2",
    subtitle: "Intermediate",
    duration: "Bulan 3–5",
    color: "#60A5FA",
    bg: "#0c1a2e",
    icon: "📈",
    description: "Mulai immersion — hidup dalam bahasa Inggris sebanyak mungkin.",
    skills: {
      reading: {
        goal: "Baca dokumentasi teknis tanpa terlalu sering translate",
        steps: [
          "Mulai baca dokumentasi resmi: MDN Web Docs, React Docs — ini wajib untuk developer",
          "Baca artikel di dev.to dan Medium tiap hari",
          "Ganti bahasa HP, semua aplikasi, dan browser ke English",
        ],
        platforms: [
          { name: "MDN Web Docs", url: "developer.mozilla.org", free: true },
          { name: "dev.to", url: "dev.to", free: true },
          { name: "Medium", url: "medium.com", free: true },
        ],
      },
      writing: {
        goal: "Nulis paragraf panjang dan email profesional",
        steps: [
          "Tulis ringkasan artikel yang kamu baca dalam bahasa Inggrismu sendiri",
          "Latihan nulis email profesional: 'Dear hiring manager...'",
          "Post komentar / diskusi di komunitas GitHub atau dev.to",
        ],
        platforms: [
          { name: "Grammarly Premium", url: "grammarly.com", free: false },
          { name: "GitHub Discussions", url: "github.com", free: true },
          { name: "dev.to Community", url: "dev.to", free: true },
        ],
      },
      listening: {
        goal: "Pahami 70% konten tanpa subtitle",
        steps: [
          "Nonton video coding dengan subtitle Inggris (bukan Indonesia)",
          "Kalau ada kata tidak dimengerti, pause — jangan langsung skip",
          "Mulai dengarkan podcast tech: Syntax.fm, The Changelog",
        ],
        platforms: [
          { name: "Syntax.fm Podcast", url: "syntax.fm", free: true },
          { name: "YouTube (subtitle EN)", url: "youtube.com", free: true },
          { name: "The Changelog", url: "changelog.com", free: true },
        ],
      },
      speaking: {
        goal: "Bisa bicara 1–2 menit tanpa berhenti lama",
        steps: [
          "Teknik shadowing: ikuti persis cara bicara di video, tirukan intonasi dan kecepatannya",
          "Latihan teknik 'Think in English' — kalau lihat benda, sebut namanya dalam Inggris",
          "Coba bergabung komunitas Discord developer internasional, mulai dari chat dulu",
        ],
        platforms: [
          { name: "Elsa Speak", url: "elsaspeak.com", free: false },
          { name: "Speeko", url: "speeko.co", free: false },
          { name: "Discord (Reactiflux, etc)", url: "discord.com", free: true },
        ],
      },
    },
  },
  {
    id: 3,
    title: "Fase 3",
    subtitle: "Advanced",
    duration: "Bulan 6–12",
    color: "#F59E0B",
    bg: "#1c0f00",
    icon: "🚀",
    description: "Gunakan bahasa Inggris untuk hal nyata — kerja, interview, networking.",
    skills: {
      reading: {
        goal: "Baca apapun dalam bahasa Inggris dengan nyaman",
        steps: [
          "Baca buku tech dalam bahasa Inggris: 'You Don't Know JS' (gratis di GitHub)",
          "Ikuti newsletter tech: JavaScript Weekly, CSS Tricks",
          "Baca thread Twitter/X dari developer senior internasional",
        ],
        platforms: [
          { name: "You Don't Know JS (GitHub)", url: "github.com/getify/You-Dont-Know-JS", free: true },
          { name: "JavaScript Weekly", url: "javascriptweekly.com", free: true },
          { name: "CSS-Tricks", url: "css-tricks.com", free: true },
        ],
      },
      writing: {
        goal: "Nulis cover letter, CV, dan profil LinkedIn dalam bahasa Inggris",
        steps: [
          "Buat profil LinkedIn full dalam bahasa Inggris",
          "Tulis artikel teknis pertamamu di dev.to — ini juga membangun personal brand",
          "Latihan menjawab interview question tertulis: 'Tell me about yourself'",
        ],
        platforms: [
          { name: "LinkedIn", url: "linkedin.com", free: true },
          { name: "dev.to", url: "dev.to", free: true },
          { name: "Hemingway Editor", url: "hemingwayapp.com", free: true },
        ],
      },
      listening: {
        goal: "Pahami meeting online tanpa kesulitan",
        steps: [
          "Nonton tech talk / conference: JSConf, Google I/O di YouTube tanpa subtitle",
          "Latihan dengarkan berbagai aksen: British, American, Indian (semua ada di dunia kerja)",
          "Ikuti live streaming coding di Twitch atau YouTube",
        ],
        platforms: [
          { name: "JSConf YouTube", url: "youtube.com/@jsconf", free: true },
          { name: "Google I/O", url: "io.google", free: true },
          { name: "Twitch (coding streams)", url: "twitch.tv", free: true },
        ],
      },
      speaking: {
        goal: "Bisa interview dalam bahasa Inggris dan daily standup",
        steps: [
          "Mock interview dengan AI: gunakan aku (Claude) untuk simulasi interview dalam Inggris",
          "Bergabung Toastmasters online atau komunitas speaking internasional",
          "Rekam dirimu menjawab pertanyaan interview, evaluasi sendiri",
        ],
        platforms: [
          { name: "Claude (mock interview)", url: "claude.ai", free: true },
          { name: "Toastmasters", url: "toastmasters.org", free: false },
          { name: "Pramp (mock interview)", url: "pramp.com", free: true },
        ],
      },
    },
  },
];

const skillColors = {
  reading: { color: "#a78bfa", label: "📖 Reading" },
  writing: { color: "#34d399", label: "✍️ Writing" },
  listening: { color: "#60a5fa", label: "🎧 Listening" },
  speaking: { color: "#f97316", label: "🗣️ Speaking" },
};

export default function EnglishRoadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeSkill, setActiveSkill] = useState("reading");

  const phase = phases[activePhase];
  const skill = phase.skills[activeSkill];

  return (
    <div style={{
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#e2e8f0",
      padding: "24px 16px",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#64748b", marginBottom: 8, textTransform: "uppercase" }}>
          Roadmap Lengkap
        </div>
        <h1 style={{
          fontSize: "clamp(24px, 5vw, 40px)",
          fontWeight: 800,
          background: "linear-gradient(135deg, #60a5fa, #a78bfa, #34d399)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          margin: 0,
        }}>
          Belajar Bahasa Inggris
        </h1>
        <p style={{ color: "#64748b", marginTop: 8, fontSize: 14 }}>
          Dari nol sampai siap interview kerja di perusahaan luar negeri
        </p>
      </div>

      {/* Phase Selector */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, justifyContent: "center", flexWrap: "wrap" }}>
        {phases.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setActivePhase(i)}
            style={{
              padding: "10px 20px",
              borderRadius: 12,
              border: `2px solid ${activePhase === i ? p.color : "#1e293b"}`,
              background: activePhase === i ? p.bg : "#0f172a",
              color: activePhase === i ? p.color : "#64748b",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 14,
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>{p.icon}</span>
            <div style={{ textAlign: "left" }}>
              <div>{p.title}: {p.subtitle}</div>
              <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.8 }}>{p.duration}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Phase Description */}
      <div style={{
        background: phase.bg,
        border: `1px solid ${phase.color}33`,
        borderLeft: `4px solid ${phase.color}`,
        borderRadius: 12,
        padding: "14px 18px",
        marginBottom: 20,
        fontSize: 14,
        color: "#cbd5e1",
      }}>
        <span style={{ color: phase.color, fontWeight: 700 }}>{phase.icon} {phase.title} — {phase.duration}: </span>
        {phase.description}
      </div>

      {/* Skill Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {Object.entries(skillColors).map(([key, val]) => (
          <button
            key={key}
            onClick={() => setActiveSkill(key)}
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              border: `1px solid ${activeSkill === key ? val.color : "#1e293b"}`,
              background: activeSkill === key ? `${val.color}18` : "#0f172a",
              color: activeSkill === key ? val.color : "#64748b",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              transition: "all 0.2s",
            }}
          >
            {val.label}
          </button>
        ))}
      </div>

      {/* Skill Content */}
      <div style={{
        background: "#0f172a",
        borderRadius: 16,
        border: `1px solid #1e293b`,
        padding: 20,
        marginBottom: 20,
      }}>
        {/* Goal */}
        <div style={{
          background: `${skillColors[activeSkill].color}12`,
          border: `1px solid ${skillColors[activeSkill].color}30`,
          borderRadius: 10,
          padding: "12px 16px",
          marginBottom: 20,
          display: "flex",
          gap: 10,
          alignItems: "flex-start",
        }}>
          <span style={{ fontSize: 18 }}>🎯</span>
          <div>
            <div style={{ fontSize: 11, color: skillColors[activeSkill].color, fontWeight: 700, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>
              Target {phase.duration}
            </div>
            <div style={{ fontSize: 14, color: "#e2e8f0" }}>{skill.goal}</div>
          </div>
        </div>

        {/* Steps */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>
            📋 Langkah-langkah
          </div>
          {skill.steps.map((step, i) => (
            <div key={i} style={{
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              marginBottom: 12,
              padding: "10px 14px",
              background: "#0a0a14",
              borderRadius: 8,
            }}>
              <div style={{
                minWidth: 24,
                height: 24,
                borderRadius: "50%",
                background: skillColors[activeSkill].color,
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 800,
              }}>
                {i + 1}
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.6, color: "#cbd5e1" }}>{step}</div>
            </div>
          ))}
        </div>

        {/* Platforms */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>
            🔗 Platform yang Digunakan
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {skill.platforms.map((p, i) => (
              <div key={i} style={{
                padding: "6px 12px",
                background: "#1e293b",
                borderRadius: 8,
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                gap: 6,
                border: "1px solid #2d3748",
              }}>
                <span style={{ color: "#e2e8f0" }}>{p.name}</span>
                <span style={{
                  fontSize: 10,
                  padding: "2px 6px",
                  borderRadius: 4,
                  background: p.free ? "#16a34a22" : "#d9770622",
                  color: p.free ? "#4ade80" : "#fb923c",
                  fontWeight: 700,
                }}>
                  {p.free ? "GRATIS" : "BERBAYAR"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Schedule */}
      <div style={{
        background: "#0f172a",
        borderRadius: 16,
        border: "1px solid #1e293b",
        padding: 20,
        marginBottom: 20,
      }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#e2e8f0", marginBottom: 16 }}>
          ⏰ Jadwal Harian yang Disarankan
        </div>
        {[
          { time: "Pagi (15 mnt)", activity: "Duolingo + baca 1 artikel pendek", color: "#4ade80" },
          { time: "Siang (20 mnt)", activity: "Nonton 1 video coding dalam bahasa Inggris", color: "#60a5fa" },
          { time: "Malam (15 mnt)", activity: "Tulis jurnal 3–5 kalimat + shadowing 5 menit", color: "#f59e0b" },
        ].map((item, i) => (
          <div key={i} style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 10,
            padding: "10px 14px",
            background: "#0a0a14",
            borderRadius: 8,
          }}>
            <div style={{
              minWidth: 90,
              fontSize: 12,
              fontWeight: 700,
              color: item.color,
            }}>
              {item.time}
            </div>
            <div style={{ fontSize: 13, color: "#cbd5e1" }}>{item.activity}</div>
          </div>
        ))}
        <div style={{
          marginTop: 12,
          padding: "10px 14px",
          background: "#1e293b",
          borderRadius: 8,
          fontSize: 13,
          color: "#94a3b8",
          textAlign: "center",
        }}>
          Total: <strong style={{ color: "#e2e8f0" }}>~50 menit per hari</strong> — konsisten ini lebih penting dari belajar 5 jam sekali seminggu
        </div>
      </div>

      {/* Motivational Footer */}
      <div style={{
        background: "linear-gradient(135deg, #1e1b4b, #0c1a2e)",
        borderRadius: 16,
        padding: "20px",
        border: "1px solid #312e81",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 22, marginBottom: 8 }}>💡</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#a5b4fc", marginBottom: 6 }}>
          Kunci utama: Konsistensi, bukan intensitas
        </div>
        <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>
          50 menit setiap hari selama 12 bulan = <strong style={{ color: "#94a3b8" }}>300+ jam</strong> latihan.<br />
          Itu lebih dari cukup untuk siap kerja di perusahaan internasional.
        </div>
      </div>
    </div>
  );
}
