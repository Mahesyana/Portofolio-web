import '../styles/pages.css';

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

        {/* KATEGORI 1: BAHASA PEMROGRAMAN WEB (DIKUASAI) */}
        <div className="app-card skill-category-card">
          <div className="skill-category-header">
            <span>💻 Bahasa Pemrograman Web</span>
            <span className="skill-status-tag tag-mastered">Dikuasai</span>
          </div>
          <div className="skill-pills-list">
            <span className="skill-pill">HTML5 Semantik</span>
            <span className="skill-pill">CSS3 (Flexbox/Grid/Theming)</span>
            <span className="skill-pill">Dasar JavaScript (ES6+)</span>
            <span className="skill-pill">DOM &amp; Event Handling</span>
          </div>
        </div>

        {/* KATEGORI 2: MODERN FRONTEND (SEDANG DIPELAJARI) */}
        <div className="app-card skill-category-card">
          <div className="skill-category-header">
            <span>⚛️ Modern Web Stack</span>
            <span className="skill-status-tag tag-learning">Sedang Dipelajari</span>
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
            <span className="skill-status-tag tag-learning">Sedang Dipelajari</span>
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
            <span className="skill-pill">Git &amp; GitHub</span>
            <span className="skill-pill">Google Antigravity</span>
            <span className="skill-pill">VS Code &amp; Live Server</span>
            <span className="skill-pill">Vercel Deployment</span>
            <span className="skill-pill">ChatGPT</span>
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
          Pengelompokan keahlian di atas disusun secara objektif dan jujur untuk keperluan evaluasi guru penguji. Kategori <strong>Sedang Dipelajari</strong> mencerminkan teknologi dan API browser yang dieksplorasi melalui bantuan AI (<strong>ChatGPT</strong> &amp; <strong>Google Antigravity</strong>) pada proyek portofolio, di mana saya masih mendalami pemahaman kodenya secara bertahap dan tidak mengklaimnya sebagai keahlian mandiri sebelum diuji secara tuntas.
        </p>
      </div>

    </div>
  );
}
