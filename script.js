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
    title: "Deteksi Parkir Liar Real-Time",
    description: "Pipeline big data dan YOLOv8 untuk mendeteksi kendaraan yang parkir liar secara otomatis.",
    category: "data",
    tags: ["Python", "YOLOv8", "Big Data"],
    url: "https://github.com/clarissazea/Sistem-Deteksi-Parkir-Liar-Real-Time-Berbasis-YOLOv8-dan-Big-Data-Pipeline",
    preview: "preview-data",
    featured: true
  },
  {
    title: "Project Mobile App",
    description: "Slot untuk proyek Android yang belum dimasukkan ke GitHub. Lengkapi nama, deskripsi, dan tautan demo.",
    category: "mobile",
    tags: ["Android", "Mobile", "Coming Soon"],
    url: "#",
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
