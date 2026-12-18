const projects = [
  {
    title: "FP Pemrograman Website",
    description: "Backend aplikasi WordIT untuk belajar dan bermain kosakata dengan fitur interaktif.",
    category: "web",
    tags: ["TypeScript", "Backend", "WordIT"],
    url: "https://github.com/clarissazea/FP-PemrogramanWebsite-BE-2025",
    preview: "preview-web",
    featured: true
  },
  {
    title: "Project Finance Bot",
    description: "Chatbot keuangan real-time dengan dashboard interaktif, integrasi WebSocket, Node.js, dan backend Python gRPC.",
    category: "web",
    tags: ["Python", "Node.js", "WebSocket", "gRPC"],
    url: "https://github.com/clarissazea/Project-Finance-Bot",
    preview: "preview-web",
    featured: true
  },
  {
    title: "Deteksi Parkir Liar Real-Time",
    description: "Pipeline big data dan YOLOv8 untuk mendeteksi kendaraan yang parkir liar secara otomatis.",
    category: "data",
    tags: ["Python", "YOLOv8", "Big Data"],
    url: "https://github.com/clarissazea/Sistem-Deteksi-Parkir-Liar-Real-Time-Berbasis-YOLOv8-dan-Big-Data-Pipeline",
    preview: "preview-data",
    featured: true
  },
  {
    title: "P03 Intent & Database CRUD",
    description: "Aplikasi Android dengan navigasi antar Activity, SQLite, serta fitur tambah, ubah, hapus, dan tampil data.",
    category: "mobile",
    tags: ["Android", "Java", "SQLite"],
    url: "https://github.com/clarissazea/P03_Intent",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P02 Kalkulator Luas",
    description: "Aplikasi Android Kotlin untuk menghitung luas bangun datar melalui antarmuka sederhana.",
    category: "mobile",
    tags: ["Kotlin", "Android", "Calculator"],
    url: "https://github.com/clarissazea/P02_KalkulatorLuas",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P11 Maps",
    description: "Aplikasi Android dengan tampilan dan kontrol peta untuk eksplorasi lokasi.",
    category: "mobile",
    tags: ["Android", "Java", "Maps"],
    url: "https://github.com/clarissazea/P11_Maps",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P12 Maps GPS",
    description: "Aplikasi Android Maps dengan fitur lokasi GPS, navigasi, dan perhitungan rute.",
    category: "mobile",
    tags: ["Android", "Java", "GPS", "Maps"],
    url: "https://github.com/clarissazea/P12_Maps-GPS",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "MLAKU Final Project Pemmob",
    description: "Final project pengembangan aplikasi mobile MLAKU dengan fitur navigasi dan pengalaman pengguna.",
    category: "mobile",
    tags: ["Android", "Kotlin", "Final Project"],
    url: "https://github.com/clarissazea/MLAKU-FinalProject-Pemmob",
    preview: "preview-mobile",
    featured: true,
    phone: true
  },
  {
    title: "My Application",
    description: "Proyek Android Jetpack Compose sebagai dasar pengembangan antarmuka modern.",
    category: "mobile",
    tags: ["Android", "Kotlin", "Compose"],
    url: "https://github.com/clarissazea/MyApplication",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P04 CRUD",
    description: "Aplikasi Android untuk implementasi operasi CRUD pada data aplikasi.",
    category: "mobile",
    tags: ["Android", "CRUD", "Mobile"],
    url: "https://github.com/clarissazea/P04_CRUD",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P05 ListView",
    description: "Aplikasi Android untuk menampilkan dan mengelola kumpulan data menggunakan ListView.",
    category: "mobile",
    tags: ["Android", "Java", "ListView"],
    url: "https://github.com/clarissazea/P05_ListView",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P06 Kamera",
    description: "Aplikasi Android yang memanfaatkan fitur kamera perangkat untuk menangkap gambar.",
    category: "mobile",
    tags: ["Android", "Java", "Camera"],
    url: "https://github.com/clarissazea/P06_Kamera",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P07 Sensor",
    description: "Aplikasi Android untuk membaca dan memanfaatkan sensor perangkat secara real-time.",
    category: "mobile",
    tags: ["Android", "Java", "Sensor"],
    url: "https://github.com/clarissazea/P07_Sensor",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "P08 Qiblat Finder",
    description: "Aplikasi Android untuk membantu menentukan arah kiblat berdasarkan lokasi pengguna.",
    category: "mobile",
    tags: ["Android", "Java", "Location"],
    url: "https://github.com/clarissazea/P08_QiblatFinder",
    preview: "preview-mobile",
    featured: false,
    phone: true
  },
  {
    title: "AI Detection: Human vs AI",
    description: "Eksperimen artificial intelligence untuk mendeteksi kode yang ditulis manusia atau AI.",
    category: "data",
    tags: ["Python", "AI", "Jupyter"],
    url: "https://github.com/clarissazea/FinalProject_ArtificiaIIntelligence_DetectionCodeHumanvsAi",
    preview: "preview-ai",
    featured: false
  },
  {
    title: "SafeTalk Cryptography",
    description: "Implementasi konsep kriptografi dalam aplikasi komunikasi yang mengutamakan privasi.",
    category: "web",
    tags: ["HTML", "Cryptography", "Security"],
    url: "https://github.com/clarissazea/SafeTalk-Kriptografi",
    preview: "preview-web",
    featured: false
  },
  {
    title: "Kalkulator Kotlin",
    description: "Aplikasi kalkulator berbasis Kotlin sebagai latihan pengembangan aplikasi mobile.",
    category: "mobile",
    tags: ["Kotlin", "Android", "Mobile"],
    url: "https://github.com/clarissazea/kalkulator-kotlin",
    preview: "preview-mobile",
    featured: false,
    phone: true
  }
];

const grid = document.querySelector("#project-grid");

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);

  grid.innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card ${project.featured ? "featured" : ""}">
      <div class="project-preview ${project.preview}">
        ${project.phone ? '<div class="preview-phone"></div>' : '<div class="preview-window"></div>'}
      </div>
      <div class="project-meta">
        <div class="project-meta-header">
          <h3>${project.title}</h3>
          <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
        </div>
        <p>${project.description}</p>
        <div class="tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        ${project.url === "#" ? '<span class="project-link">Not published yet</span>' : `<a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">View repository ↗</a>`}
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

renderProjects();
