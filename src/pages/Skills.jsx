import '../styles/pages.css';

const TOOL_ITEMS = [
  {
    name: 'Git & GitHub',
    icons: (
      <span className="tool-icons-group" aria-hidden="true">
        {/* Simple Icons: Git (#F05032) */}
        <svg className="tool-icon-svg" viewBox="0 0 24 24" fill="#F05032" xmlns="http://www.w3.org/2000/svg">
          <path d="M23.638 10.498L13.502.362c-.486-.486-1.275-.486-1.76 0L9.897 2.207 13.01 5.32c.792-.267 1.706.012 2.261.567.56.56.834 1.487.557 2.285l3.14 3.14c.799-.277 1.725-.003 2.285.557 1.096 1.096 1.096 2.874 0 3.97-1.096 1.096-2.874 1.096-3.97 0-.593-.593-.842-1.442-.55-2.212l-2.936-2.935v5.122c.383.212.716.516.958.758 1.096 1.096 1.096 2.874 0 3.97-1.096 1.096-2.874 1.096-3.97 0-1.096-1.096-1.096-2.874 0-3.97.319-.319.704-.564 1.121-.724v-5.263c-.417-.16-.802-.405-1.121-.724-.766-.766-.999-1.834-.694-2.775L7.498 4.542.362 11.678c-.486.486-.486 1.275 0 1.76l10.136 10.136c.486.486 1.275.486 1.76 0l11.38-11.38c.486-.486.486-1.275 0-1.756z" />
        </svg>
        {/* Simple Icons: GitHub (currentColor untuk light/dark mode) */}
        <svg className="tool-icon-svg" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      </span>
    ),
  },
  {
    name: 'Google Antigravity',
    icons: (
      /* Antigravity Vector Mark */
      <svg className="tool-icon-svg" viewBox="0 0 24 24" fill="#4285F4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.006 3.02q1.736-.02 2.682 1.303q.945 1.323 1.648 2.985q.612 1.46 1.212 3.288q.6 1.829 1.256 3.683q.65 1.779 1.387 3.342q.736 1.564 1.703 2.643q.123.148.118.323t-.13.284q-.142.129-.31.135t-.31-.117q-1.745-1.627-2.933-3.434q-1.189-1.807-2.296-3.02q-.85-.95-1.823-1.51q-.972-.56-2.204-.54q-1.233-.02-2.205.54t-1.822 1.51q-1.108 1.213-2.296 3.02T2.75 20.889q-.14.123-.31.117t-.311-.135q-.123-.11-.129-.284t.117-.323q.967-1.06 1.704-2.633t1.387-3.342q.656-1.854 1.256-3.683q.6-1.828 1.212-3.288q.703-1.662 1.648-2.985q.946-1.325 2.682-1.303z" />
      </svg>
    ),
  },
  {
    name: 'VS Code & Live Server',
    icons: (
      /* Simple Icons: Visual Studio Code (#007ACC) */
      <svg className="tool-icon-svg" viewBox="0 0 24 24" fill="#007ACC" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.15 2.587L18.21.21a1.39 1.39 0 00-1.59.328L7.332 9.38 2.52 5.562a1.077 1.077 0 00-1.44.11L.224 6.82a1.077 1.077 0 00.11 1.44l4.28 3.73-4.28 3.73a1.077 1.077 0 00-.11 1.44l.856 1.148a1.077 1.077 0 001.44.11l4.812-3.818 9.288 8.842a1.39 1.39 0 001.59.328l4.94-2.377a1.39 1.39 0 00.85-1.268V3.855a1.39 1.39 0 00-.85-1.268zM7.332 14.15L3.922 12l3.41-2.15v4.3zM16.5 18.51l-6.84-6.51 6.84-6.51v13.02z" />
      </svg>
    ),
  },
  {
    name: 'Vercel Deployment',
    icons: (
      /* Simple Icons: Vercel (currentColor untuk light/dark mode) */
      <svg className="tool-icon-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 22.525H0l12-21.05 12 21.05z" />
      </svg>
    ),
  },
  {
    name: 'ChatGPT',
    icons: (
      /* Aset SVG lokal di /tools/chatgpt.svg (mengikuti pola aset /flags/*.svg) */
      <img className="tool-icon-svg" src="/tools/chatgpt.svg" alt="" aria-hidden="true" />
    ),
  },
];

export default function Skills() {
  return (
    <div className="container">
      <div className="page-header">
        <div className="page-eyebrow">Keahlian Teknis &amp; Eksplorasi</div>
        <h1 className="page-title">Keterampilan &amp; Teknologi</h1>
        <p className="page-subtitle">Disampaikan secara transparan dan jujur sesuai tingkat pemahaman aktual.</p>
      </div>

      <div className="skills-grid">

        {/* BARIS 1 — Skill 1: Bahasa Pemrograman Web | Skill 2: Modern Web Stack */}

        {/* KATEGORI 1: BAHASA PEMROGRAMAN WEB (INTERMEDIATE) */}
        <div className="app-card skill-category-card">
          <div className="skill-category-header">
            <span>💻 Bahasa Pemrograman Web</span>
            <span className="skill-status-tag level-intermediate">Intermediate</span>
          </div>
          <div className="skill-pills-list">
            <span className="skill-pill">HTML5 Semantik</span>
            <span className="skill-pill">CSS3 (Flexbox/Grid/Theming)</span>
            <span className="skill-pill">Dasar JavaScript (ES6+)</span>
            <span className="skill-pill">DOM &amp; Event Handling</span>
          </div>
        </div>

        {/* KATEGORI 2: MODERN FRONTEND (BEGINNER) */}
        <div className="app-card skill-category-card">
          <div className="skill-category-header">
            <span>⚛️ Modern Web Stack</span>
            <span className="skill-status-tag tag-learning">Beginner</span>
          </div>
          <div className="skill-pills-list">
            <span className="skill-pill highlight">React 19 (Component &amp; State)</span>
            <span className="skill-pill">React Router v7 (Client Routing)</span>
            <span className="skill-pill">Vite 8 (Dev Server &amp; Bundler)</span>
            <span className="skill-pill">Plain CSS Variables (Design Tokens)</span>
          </div>
        </div>

        {/* BARIS 2 — Skill 3: Browser APIs | Word + Spreadsheet */}

        {/* KATEGORI 3: BROWSER APIS & FITUR LANJUTAN */}
        <div className="app-card skill-category-card">
          <div className="skill-category-header">
            <span>💾 Browser APIs &amp; Data Logic</span>
            <span className="skill-status-tag tag-learning">Beginner</span>
          </div>
          <div className="skill-pills-list">
            <span className="skill-pill">IndexedDB (Database Browser)</span>
            <span className="skill-pill">Canvas API (Ekspor Gambar PNG)</span>
            <span className="skill-pill">Backup &amp; Restore (JSON Data)</span>
            <span className="skill-pill">Local Storage</span>
          </div>
        </div>

        {/* KATEGORI 4: WORD & SPREADSHEET — setengah lebar, sejajar Skill 3 */}
        <div className="app-card skill-category-card">
          <div className="skill-category-header">
            <span>📄 Office &amp; Produktivitas</span>
          </div>
          <div className="skill-items-list">
            <div className="skill-item-row">
              <div className="skill-item-info">
                <span className="skill-item-name">Microsoft Word</span>
                <span className="skill-item-desc">Membuat dan memformat dokumen, laporan, serta dokumen akademik dengan fitur dasar hingga menengah.</span>
              </div>
              <span className="skill-level-tag level-intermediate">Intermediate</span>
            </div>
            <div className="skill-item-row">
              <div className="skill-item-info">
                <span className="skill-item-name">Spreadsheet Management</span>
                <span className="skill-item-desc">Mengelola data, formula dasar, dan tabel sederhana di Excel / Google Sheets.</span>
              </div>
              <span className="skill-level-tag level-basic">Basic</span>
            </div>
          </div>
        </div>

        {/* BARIS 3 — AI Utilization: full width */}

        {/* KATEGORI 5: AI UTILIZATION — span 2 kolom penuh */}
        <div className="app-card skill-category-card skill-card-full">
          <div className="skill-category-header">
            <span>🤖 AI Utilization</span>
            <span className="skill-level-tag level-intermediate" style={{ padding: '0.15rem 0.6rem' }}>Intermediate</span>
          </div>
          <div className="skill-ai-body">
            <p className="skill-ai-desc">
              Memanfaatkan AI generatif seperti <strong>ChatGPT</strong> dan <strong>Google Antigravity</strong> (AI IDE) untuk riset, perencanaan proyek, pembuatan konten, dan debugging kode. Mampu menyusun prompt yang efektif dan menginterpretasikan output secara kritis sesuai kebutuhan.
            </p>
            <div className="skill-pills-list" style={{ marginTop: '0.75rem' }}>
              <span className="skill-pill">ChatGPT (OpenAI)</span>
              <span className="skill-pill">Google Antigravity (AI IDE)</span>
              <span className="skill-pill">Prompt Engineering Dasar</span>
              <span className="skill-pill">AI-assisted Writing</span>
              <span className="skill-pill">AI-assisted Debugging</span>
            </div>
          </div>
        </div>

        {/* BARIS 4 — Tools: full width */}

        {/* KATEGORI 6: TOOLS & WORKFLOW — span 2 kolom penuh */}
        <div className="app-card skill-category-card skill-card-full">
          <div className="skill-category-header">
            <span>🛠️ Tools &amp; Development Workflow</span>
            <span className="skill-status-tag tag-tools">Alat Kerja</span>
          </div>
          <div className="skill-pills-list">
            {TOOL_ITEMS.map((tool) => (
              <span key={tool.name} className="skill-pill tool-pill">
                {tool.icons}
                <span>{tool.name}</span>
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Catatan Kaki Integritas Akademik */}
      <div className="app-card skills-integrity-notice">
        <div className="integrity-notice-header">
          <span className="integrity-icon">⚖️</span>
          <h4>Komitmen Integritas Akademik &amp; Pemahaman Mandiri</h4>
        </div>
        <p>
          Pengelompokan keahlian di atas disusun secara objektif dan jujur untuk keperluan evaluasi guru penguji. Kategori berlabel <strong>Beginner</strong> mencerminkan teknologi dan API browser yang dieksplorasi melalui bantuan AI (<strong>ChatGPT</strong> &amp; <strong>Google Antigravity</strong>) pada proyek portofolio, di mana saya masih mendalami pemahaman kodenya secara bertahap dan tidak mengklaimnya sebagai keahlian mandiri sebelum diuji secara tuntas.
        </p>
      </div>

    </div>
  );
}
