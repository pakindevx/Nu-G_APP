const NU_STORAGE_KEY = "nu_platform_state_v1";

function loadSavedState() {
  try {
    const raw = localStorage.getItem(NU_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveState(partial) {
  try {
    const current = loadSavedState();
    const next = Object.assign({}, current, partial, { updatedAt: Date.now() });
    localStorage.setItem(NU_STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    // Ignore storage quota errors
  }
}

async function fetchCampusData() {
  const res = await fetch("data/campus-data.json", { cache: "no-store" });
  if (!res.ok) throw new Error("ไม่สามารถโหลดข้อมูลสถานที่ได้");
  return res.json();
}

function renderHeader(activeKey) {
  const items = [
    { key: "map", label: "แผนที่มหาวิทยาลัย", href: "index.html" },
    { key: "faculties", label: "คณะและอาคาร", href: "faculties.html" },
    { key: "services", label: "ร้านค้าและบริการ", href: "services.html" },
    { key: "dorm", label: "หอพัก", href: "dorm.html" },
    { key: "transport", label: "เส้นทางรถ", href: "transport.html" },
    { key: "checklist", label: "เช็กลิสต์", href: "checklist.html" },
    { key: "about", label: "เกี่ยวกับโครงการ", href: "about.html" },
    { key: "contact", label: "ติดต่อ", href: "contact.html" }
  ];

  const navHtml = items.map(item => `
    <li class="nav-item">
      <a class="nav-link ${item.key === activeKey ? "active" : ""}" href="${item.href}">${item.label}</a>
    </li>
  `).join("");

  const mount = document.getElementById("siteHeaderMount");
  if (mount) {
    mount.innerHTML = `
      <header class="site-header">
        <div class="container py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <a class="brand-mark" href="index.html">
            <span class="brand-bar"></span>
            <span>
              <span class="brand-title">Naresuan University</span>
              <span class="brand-sub">Campus Map & Services Platform</span>
            </span>
          </a>
          <button class="btn btn-sm btn-nu-outline d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#nuNavCollapse">
            <i class="bi bi-list"></i> เมนู
          </button>
          <div class="collapse d-lg-block" id="nuNavCollapse">
            <ul class="nav nav-pills-nu flex-column flex-lg-row gap-1 pt-2 pt-lg-0">${navHtml}</ul>
          </div>
        </div>
      </header>
    `;
  }
}

function renderFooter() {
  const mount = document.getElementById("siteFooterMount");
  if (mount) {
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <div>
            <strong class="text-dark">Naresuan University Campus Platform</strong> · อัตลักษณ์สีแสด (#F58220) และเทามหาวิทยาลัย (#A7A9AC)
          </div>
          <div>
            ติดต่อ: <a href="mailto:campus-platform@nu.ac.th" style="color:#D96B0E;text-decoration:none;">campus-platform@nu.ac.th</a>
          </div>
        </div>
      </footer>
    `;
  }
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name) || "";
}
