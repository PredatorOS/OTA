/*
 * PredatorOS Apex — Live OTA Explorer & UI Interactions
 * Fetches real-time device metadata, Full/Patch OTA feeds, and changelogs
 * from https://raw.githubusercontent.com/PredatorOS/OTA/main/
 */

const OTA_RAW_BASE = "https://raw.githubusercontent.com/PredatorOS/OTA/main";

// Built-in snapshot fallback so initial render is instant even offline or rate-limited.
const FALLBACK_DATA = {
  officialDevices: {
    annibale: [
      "6A:F7:A5:B4:2D:07:48:8E:41:C5:E6:4F:69:41:D3:DC:1F:0F:1D:AC:48:84:6E:12:3C:36:18:CD:47:B0:5B:4C",
    ],
    zorn: [
      "6A:F7:A5:B4:2D:07:48:8E:41:C5:E6:4F:69:41:D3:DC:1F:0F:1D:AC:48:84:6E:12:3C:36:18:CD:47:B0:5B:4C",
    ],
  },
  metadata: {
    annibale: {
      brand: "Xiaomi",
      name: "POCO F8 Pro / Redmi K90",
      soc: "Snapdragon 8 Elite",
      maintainer: "Victory Herawidatama",
      maintainer_url: "https://github.com/PredatorOS",
      status: "official",
      recovery: "AERA / Predator Recovery",
    },
    zorn: {
      brand: "Xiaomi",
      name: "POCO F7 Pro / Redmi K80",
      soc: "Snapdragon 8 Gen 3",
      maintainer: "PredatorOS Team",
      maintainer_url: "https://github.com/PredatorOS",
      status: "official",
      recovery: "Predator Recovery",
    },
  },
  feeds: {
    annibale: [
      {
        datetime: 1796686142,
        type: "official",
        version: "1.0",
        files: [
          {
            filename: "PredatorOS-1.0-apex-20261207-2328-gms-annibale.zip",
            os_patch_level: "2026-12-05",
            os_sdk_level: 37,
            sha256: "0fa3a6fc8f527e3725a5755d1d92e7c44238c93888fb36a88c509a7ce23839cb",
            size: 5130846211,
            url: "https://sourceforge.net/projects/predatoros/files/annibale/PredatorOS-1.0-apex-20261207-2328-gms-annibale.zip/download",
          },
          {
            filename: "PredatorOS-1.0-apex-20261207-2328-gms-annibale-delta.zip",
            incremental_from: "1796661457",
            os_patch_level: "2026-12-05",
            os_sdk_level: 37,
            sha256: "bc7104057bfecf2dbecd3bd60e5b03493ebba04292d0545885077b96d667e772",
            size: 23269438,
            url: "https://github.com/PredatorOS/OTA/releases/download/1.0/PredatorOS-1.0-apex-20261207-2328-gms-annibale-delta.zip",
          },
        ],
      },
    ],
    zorn: [
      {
        datetime: 1796795083,
        type: "official",
        version: "1.0",
        files: [
          {
            filename: "PredatorOS-1.0-apex-20261209-0544-gms-zorn.zip",
            os_patch_level: "2026-12-05",
            os_sdk_level: 37,
            sha256: "eca08aa6df1fadd4b242b4cc920b5675eb0d53011fa85d8b3323d9bd068157ae",
            size: 3928051426,
            url: "https://sourceforge.net/projects/predatoros/files/zorn/PredatorOS-1.0-apex-20261209-0544-gms-zorn.zip/download",
          },
        ],
      },
    ],
  },
  archives: {
    annibale: [
      {
        datetime: 1796661457,
        type: "official",
        version: "1.0",
        files: [
          {
            filename: "PredatorOS-1.0-apex-20261207-1637-gms-annibale.zip",
            os_patch_level: "2026-12-05",
            os_sdk_level: 37,
            sha256: "a3bf665e3de4f8692b83aa6d0de731062960f43e7ba33368806615fe93d1b020",
            size: 5130822967,
            url: "https://sourceforge.net/projects/predatoros/files/annibale/PredatorOS-1.0-apex-20261207-1637-gms-annibale.zip/download",
          },
          {
            filename: "PredatorOS-1.0-apex-20261207-1637-gms-annibale-delta.zip",
            incremental_from: "1796660513",
            os_patch_level: "2026-12-05",
            os_sdk_level: 37,
            sha256: "567799e5c363cc8a0481ef0022f07a184a1c0f992584ee49ce9c14dba631e48d",
            size: 39596082,
            url: "https://github.com/PredatorOS/OTA/releases/download/1.0/PredatorOS-1.0-apex-20261207-1637-gms-annibale-delta.zip",
          },
        ],
      },
    ],
  },
  defaultWhatsNew: {
    title: "What's new in PredatorOS",
    hello_subtitle: "PredatorOS 1.0 (Apex) — Android 17",
    highlights: [
      {
        title: "PredatorWings Customization Hub",
        summary:
          "All customizations are now front and center at the top of Settings with a colorful Bubble Nav Bar and dedicated tabs.",
      },
      {
        title: "Bento Settings & About Phone",
        summary:
          "A redesigned Material 3 Expressive Settings homepage and About Phone spec dashboard with quick access to PredatorWings, About, and System.",
      },
      {
        title: "Liquid Glass & Dynamic Island",
        summary:
          "Refractive Liquid Glass surfaces, COS experience options, and interactive LunarisBar / Dynamic Island popups.",
      },
      {
        title: "Predator DeX",
        summary:
          "Turn your phone into a desktop workstation with dock, Launchpad, Control Centre, and phone-as-touchpad support.",
      },
      {
        title: "Enhanced TrickyStore & Keybox Tools",
        summary:
          "Import, validate, export, and inspect keybox details directly from PredatorWings with improved Play Integrity protection.",
      },
    ],
  },
};

const state = {
  devices: [],
  selectedCodename: null,
  selectedPackageMode: "full", // "full" | "delta"
  searchQuery: "",
  brandFilter: "All",
};

/* ==========================================================================
   Utilities
   ========================================================================== */

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i += 1;
  }
  return `${value.toFixed(i >= 3 ? 2 : 1)} ${units[i]}`;
}

function formatBuildDate(unixSeconds) {
  if (!unixSeconds) return "—";
  const date = new Date(unixSeconds * 1000);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatPatchLevel(patchStr) {
  if (!patchStr) return "—";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(patchStr.trim());
  if (!match) return patchStr;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function extractBuildTag(filename) {
  const match = /(\d{8}(?:-\d{4})?)/.exec(String(filename || ""));
  return match ? match[1] : "";
}

function sdkToAndroid(sdk) {
  const map = { 37: "17", 36: "16", 35: "15", 34: "14" };
  return map[sdk] || (sdk ? `API ${sdk}` : "17");
}

async function fetchJson(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function copyText(text, buttonEl) {
  try {
    await navigator.clipboard.writeText(text);
    const orig = buttonEl.textContent;
    buttonEl.textContent = "Copied";
    setTimeout(() => {
      buttonEl.textContent = orig;
    }, 1500);
  } catch {
    buttonEl.textContent = "Failed";
  }
}

/* ==========================================================================
   Theme & Navigation
   ========================================================================== */

function initTheme() {
  const saved = localStorage.getItem("predatoros-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const theme = saved || (prefersLight ? "light" : "dark");
  applyTheme(theme);

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("predatoros-theme", next);
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const sun = document.getElementById("theme-icon-sun");
  const moon = document.getElementById("theme-icon-moon");
  if (sun && moon) {
    sun.style.display = theme === "dark" ? "block" : "none";
    moon.style.display = theme === "light" ? "block" : "none";
  }
}

function initNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Installation tabs
  document.querySelectorAll("[data-install-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.installTab;
      document.querySelectorAll("[data-install-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".install-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `panel-${target}`);
      });
    });
  });

  // Static copy buttons
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, copyBtn);
    }
  });
}

function initRevealAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

/* ==========================================================================
   OTA Data Assembly & Live Fetch
   ========================================================================== */

function normalizeReleaseEntry(entry) {
  if (!entry || typeof entry !== "object") return null;
  const files = Array.isArray(entry.files) ? entry.files : [];
  const fullFile = files.find((f) => f && !f.incremental_from) || null;
  const deltaFile = files.find((f) => f && Boolean(f.incremental_from)) || null;
  const primary = fullFile || deltaFile;
  return {
    datetime: Number(entry.datetime) || 0,
    version: entry.version || "1.0",
    type: entry.type || "official",
    fullFile,
    deltaFile,
    sdk: primary?.os_sdk_level || 37,
    patchRaw: primary?.os_patch_level || "",
    buildTag: extractBuildTag(primary?.filename || ""),
  };
}

function buildDeviceRecords(
  officialMap,
  metadataMap,
  feedsMap,
  archivesMap,
  whatsNewMap,
  defaultWhatsNew
) {
  const codenames = Array.from(
    new Set([...Object.keys(officialMap || {}), ...Object.keys(metadataMap || {})])
  );

  return codenames
    .map((codename) => {
      const meta = metadataMap?.[codename] || {};
      const feedList = Array.isArray(feedsMap?.[codename]) ? feedsMap[codename] : [];
      const archiveList = Array.isArray(archivesMap?.[codename]) ? archivesMap[codename] : [];

      const seen = new Set();
      const releases = [];
      for (const raw of [...feedList, ...archiveList]) {
        const norm = normalizeReleaseEntry(raw);
        if (!norm || (!norm.fullFile && !norm.deltaFile)) continue;
        const key = `${norm.datetime}::${norm.fullFile?.filename || norm.deltaFile?.filename || ""}`;
        if (seen.has(key)) continue;
        seen.add(key);
        releases.push(norm);
      }
      releases.sort((a, b) => b.datetime - a.datetime);

      const latest = releases[0] || null;
      const previousReleases = releases.slice(1);
      const fullFile = latest?.fullFile || null;
      const deltaFile = latest?.deltaFile || null;
      const fingerprints = officialMap?.[codename] || [];
      const whatsNew = whatsNewMap?.[codename] || defaultWhatsNew;

      return {
        codename,
        brand: meta.brand || "Community",
        name: meta.name || codename.charAt(0).toUpperCase() + codename.slice(1),
        soc: meta.soc || "ARM64",
        maintainer: meta.maintainer || "PredatorOS Team",
        maintainerUrl: meta.maintainer_url || "https://github.com/PredatorOS",
        recovery: meta.recovery || "Predator Recovery",
        status: meta.status || (fingerprints.length ? "official" : "community"),
        fingerprints,
        latest,
        previousReleases,
        fullFile,
        deltaFile,
        whatsNew,
      };
    })
    .sort((a, b) => {
      // Devices with active builds first, then newest build date, then alphabetical
      const aHas = a.latest ? 1 : 0;
      const bHas = b.latest ? 1 : 0;
      if (aHas !== bHas) return bHas - aHas;
      const dtDiff = (b.latest?.datetime || 0) - (a.latest?.datetime || 0);
      if (dtDiff !== 0) return dtDiff;
      return a.name.localeCompare(b.name);
    });
}

async function loadLiveOtaData() {
  const dot = document.getElementById("feed-dot");
  const label = document.getElementById("feed-label");

  // 1. Render instant fallback snapshot first
  state.devices = buildDeviceRecords(
    FALLBACK_DATA.officialDevices,
    FALLBACK_DATA.metadata,
    FALLBACK_DATA.feeds,
    FALLBACK_DATA.archives,
    {},
    FALLBACK_DATA.defaultWhatsNew
  );
  syncSelectionFromHash();
  renderAll();

  // 2. Fetch live JSON from PredatorOS/OTA on GitHub
  try {
    const [officialDevices, metadata, defaultWhatsNew] = await Promise.all([
      fetchJson(`${OTA_RAW_BASE}/official_devices.json`).catch(() => FALLBACK_DATA.officialDevices),
      fetchJson(`${OTA_RAW_BASE}/devices_metadata.json`).catch(() => FALLBACK_DATA.metadata),
      fetchJson(`${OTA_RAW_BASE}/whatsnew/default.json`).catch(() => FALLBACK_DATA.defaultWhatsNew),
    ]);

    const codenames = Array.from(
      new Set([...Object.keys(officialDevices || {}), ...Object.keys(metadata || {})])
    );

    const feedsMap = {};
    const archivesMap = {};
    const whatsNewMap = {};

    await Promise.all(
      codenames.map(async (codename) => {
        const [feed, archive, wn] = await Promise.all([
          fetchJson(`${OTA_RAW_BASE}/${codename}.json`).catch(() => null),
          fetchJson(`${OTA_RAW_BASE}/archive/${codename}.json`).catch(() => null),
          fetchJson(`${OTA_RAW_BASE}/whatsnew/${codename}.json`).catch(() => null),
        ]);
        if (feed) feedsMap[codename] = feed;
        if (archive) archivesMap[codename] = archive;
        if (wn) whatsNewMap[codename] = wn;
      })
    );

    state.devices = buildDeviceRecords(
      officialDevices,
      metadata,
      feedsMap,
      archivesMap,
      whatsNewMap,
      defaultWhatsNew
    );
    syncSelectionFromHash();
    renderAll();

    if (dot) dot.classList.remove("loading");
    if (label) label.textContent = `Live · PredatorOS/OTA`;
  } catch {
    if (dot) dot.classList.remove("loading");
    if (label) label.textContent = "Cached release snapshot";
  }
}

/* ==========================================================================
   Rendering
   ========================================================================== */

function updateHeroStats() {
  const activeDevices = state.devices.filter((d) => d.latest);
  const newest = activeDevices[0];

  const countEl = document.getElementById("stat-devices");
  if (countEl) {
    const n = state.devices.length;
    countEl.textContent = `${n} ${n === 1 ? "Device" : "Devices"}`;
  }

  if (newest?.latest) {
    const relEl = document.getElementById("stat-release");
    const andEl = document.getElementById("stat-android");
    const patchEl = document.getElementById("stat-patch");
    const capEl = document.getElementById("hero-caption-patch");
    const sdk = newest.fullFile?.os_sdk_level || newest.deltaFile?.os_sdk_level || 37;
    const rawPatch = newest.fullFile?.os_patch_level || newest.deltaFile?.os_patch_level;

    if (relEl) relEl.textContent = `${newest.latest.version || "1.0"} Apex`;
    if (andEl) andEl.textContent = `Android ${sdkToAndroid(sdk)} (API ${sdk})`;
    if (patchEl && rawPatch) patchEl.textContent = formatPatchLevel(rawPatch);
    if (capEl && rawPatch) {
      capEl.textContent = `Android ${sdkToAndroid(sdk)} · ${formatPatchLevel(rawPatch)}`;
    }
  }
}

function getFilteredDevices() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.devices.filter((d) => {
    if (state.brandFilter !== "All" && d.brand !== state.brandFilter) return false;
    if (!q) return true;
    return [d.name, d.codename, d.brand, d.soc, d.maintainer]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}

function renderBrandFilters() {
  const container = document.getElementById("brand-filters");
  if (!container) return;
  const brands = ["All", ...new Set(state.devices.map((d) => d.brand))];
  container.innerHTML = brands
    .map(
      (brand) => `
      <button type="button" class="filter-chip ${state.brandFilter === brand ? "active" : ""}" data-brand="${escapeHtml(brand)}">
        ${escapeHtml(brand)}
      </button>`
    )
    .join("");

  container.querySelectorAll("[data-brand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.brandFilter = btn.dataset.brand;
      renderBrandFilters();
      renderDeviceList();
    });
  });
}

function renderDeviceList() {
  const listEl = document.getElementById("device-list");
  if (!listEl) return;
  const filtered = getFilteredDevices();

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="device-row" style="cursor:default">
        <div class="device-row-name">No matching devices</div>
        <div class="device-row-meta">Try clearing your search or switching brand filters.</div>
      </div>`;
    return;
  }

  if (!filtered.some((d) => d.codename === state.selectedCodename)) {
    state.selectedCodename = filtered[0].codename;
  }

  listEl.innerHTML = filtered
    .map((d) => {
      const active = d.codename === state.selectedCodename;
      const patch = d.fullFile?.os_patch_level || d.deltaFile?.os_patch_level;
      const statusBadge = d.latest
        ? `<span class="badge-live">${escapeHtml(d.latest.type || "Official")}</span>`
        : `<span class="badge-soon">Coming soon</span>`;
      const metaLeft = d.latest
        ? `${formatBuildDate(d.latest.datetime)}${patch ? ` · ${escapeHtml(patch)}` : ""}`
        : `${escapeHtml(d.soc)}`;

      return `
        <button type="button" class="device-row ${active ? "active" : ""}" role="option" aria-selected="${active}" data-codename="${escapeHtml(d.codename)}">
          <div class="device-row-top">
            <span class="device-row-brand">${escapeHtml(d.brand)}</span>
            <span class="device-row-codename">${escapeHtml(d.codename)}</span>
          </div>
          <div class="device-row-name">${escapeHtml(d.name)}</div>
          <div class="device-row-meta">
            <span>${metaLeft}</span>
            ${statusBadge}
          </div>
        </button>`;
    })
    .join("");

  listEl.querySelectorAll("[data-codename]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCodename = btn.dataset.codename;
      state.selectedPackageMode = "full";
      history.replaceState(null, "", `#devices/${encodeURIComponent(state.selectedCodename)}`);
      renderDeviceList();
      renderDeviceDetail();
    });
  });

  renderDeviceDetail();
}

function renderDeviceDetail() {
  const detailEl = document.getElementById("device-detail");
  if (!detailEl) return;

  const device =
    state.devices.find((d) => d.codename === state.selectedCodename) || state.devices[0];
  if (!device) {
    detailEl.innerHTML = `<p style="color:var(--ink-muted)">No device feeds loaded yet.</p>`;
    return;
  }

  const hasFull = Boolean(device.fullFile);
  const hasDelta = Boolean(device.deltaFile);
  if (state.selectedPackageMode === "delta" && !hasDelta) state.selectedPackageMode = "full";
  if (state.selectedPackageMode === "full" && !hasFull && hasDelta) state.selectedPackageMode = "delta";

  const activeFile = state.selectedPackageMode === "delta" ? device.deltaFile : device.fullFile;
  const sdk = activeFile?.os_sdk_level || 37;
  const patchRaw = activeFile?.os_patch_level || "";

  const packageBlock = activeFile
    ? `
      <div class="pkg-section">
        <div class="pkg-switcher" role="tablist" aria-label="Package type">
          ${
            hasFull
              ? `<button type="button" class="pkg-tab ${state.selectedPackageMode === "full" ? "active" : ""}" data-pkg-mode="full" role="tab" aria-selected="${state.selectedPackageMode === "full"}">
                  Full ROM <span class="pkg-size">${formatBytes(device.fullFile.size)}</span>
                </button>`
              : ""
          }
          ${
            hasDelta
              ? `<button type="button" class="pkg-tab ${state.selectedPackageMode === "delta" ? "active" : ""}" data-pkg-mode="delta" role="tab" aria-selected="${state.selectedPackageMode === "delta"}">
                  Delta Patch <span class="pkg-size">${formatBytes(device.deltaFile.size)}</span>
                </button>`
              : ""
          }
        </div>

        <div class="pkg-info-bar">
          <div class="pkg-filename">${escapeHtml(activeFile.filename)}</div>
        </div>

        <p class="pkg-note">
          ${
            activeFile.incremental_from
              ? `Incremental OTA patch — applies cleanly over base incremental build <code>${escapeHtml(activeFile.incremental_from)}</code>. For clean installs or older builds, switch to <strong>Full ROM</strong>.`
              : `Complete signed ROM archive — safe for first-time clean installations or dirty upgrades over any previous PredatorOS build.`
          }
        </p>

        <div class="pkg-actions">
          <a href="${escapeHtml(activeFile.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="active-download-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/></svg>
            Download ${state.selectedPackageMode === "delta" ? "Patch" : "Full ROM"} (${formatBytes(activeFile.size)})
          </a>
          <a href="https://github.com/PredatorOS/OTA/blob/main/${encodeURIComponent(device.codename)}.json" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            Inspect JSON
          </a>
        </div>

        <div class="hash-row">
          <span class="hash-text" title="${escapeHtml(activeFile.sha256)}">SHA-256: ${escapeHtml(activeFile.sha256)}</span>
          <button type="button" class="copy-mini" data-copy="${escapeHtml(activeFile.sha256)}">Copy SHA-256</button>
        </div>
      </div>`
    : `
      <div class="upcoming-box">
        <p><strong>${escapeHtml(device.name)}</strong> (<code>${escapeHtml(device.codename)}</code>) is registered as an official PredatorOS device. Its first public OTA feed will appear here automatically as soon as <code>${escapeHtml(device.codename)}.json</code> is published to <code>PredatorOS/OTA</code>.</p>
        <a href="https://github.com/PredatorOS/OTA" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Watch PredatorOS/OTA on GitHub</a>
      </div>`;

  const sfBrowseUrl = `https://sourceforge.net/projects/predatoros/files/${encodeURIComponent(device.codename)}/`;
  const archiveBlock = device.latest
    ? `
      <div class="archive-section">
        <div class="archive-header">
          <h4 class="sub-heading">Previous Builds${device.previousReleases.length ? ` (${device.previousReleases.length})` : ""}</h4>
          <a href="${sfBrowseUrl}" target="_blank" rel="noopener noreferrer" class="archive-sf-link">
            Browse all on SourceForge ↗
          </a>
        </div>
        ${
          device.previousReleases.length
            ? `<div class="archive-list">
                ${device.previousReleases
                  .map((rel) => {
                    const primary = rel.fullFile || rel.deltaFile;
                    const sizeLabel = primary ? formatBytes(primary.size) : "—";
                    return `
                    <details class="archive-item">
                      <summary class="archive-summary">
                        <div class="archive-summary-main">
                          <span class="archive-date">${escapeHtml(formatBuildDate(rel.datetime))}</span>
                          ${rel.buildTag ? `<span class="archive-meta-pill">${escapeHtml(rel.buildTag)}</span>` : ""}
                          <span class="archive-meta-pill">v${escapeHtml(rel.version)}</span>
                          ${rel.patchRaw ? `<span class="archive-meta-pill">${escapeHtml(rel.patchRaw)}</span>` : ""}
                          ${rel.deltaFile ? `<span class="archive-meta-pill accent">+ Patch</span>` : ""}
                        </div>
                        <div class="archive-summary-right">
                          <span>${escapeHtml(sizeLabel)}</span>
                          <svg class="archive-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                        </div>
                      </summary>
                      <div class="archive-body">
                        ${primary ? `<div class="pkg-filename">${escapeHtml(primary.filename)}</div>` : ""}
                        <div class="pkg-actions">
                          ${
                            rel.fullFile
                              ? `<a href="${escapeHtml(rel.fullFile.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                                  Download Full ROM (${formatBytes(rel.fullFile.size)})
                                </a>`
                              : ""
                          }
                          ${
                            rel.deltaFile
                              ? `<a href="${escapeHtml(rel.deltaFile.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                                  Download Patch (${formatBytes(rel.deltaFile.size)})
                                </a>`
                              : ""
                          }
                        </div>
                        ${
                          primary?.sha256
                            ? `<div class="hash-row">
                                <span class="hash-text" title="${escapeHtml(primary.sha256)}">SHA-256: ${escapeHtml(primary.sha256)}</span>
                                <button type="button" class="copy-mini" data-copy="${escapeHtml(primary.sha256)}">Copy SHA-256</button>
                              </div>`
                            : ""
                        }
                      </div>
                    </details>`;
                  })
                  .join("")}
              </div>`
            : `<div class="archive-empty">
                <span>No earlier builds archived yet — previous releases will appear here automatically after the next update.</span>
              </div>`
        }
      </div>`
    : "";

  const highlights = device.whatsNew?.highlights || [];
  const highlightsBlock = highlights.length
    ? `
      <div class="highlights-section">
        <h4 class="sub-heading">${escapeHtml(device.whatsNew.hello_subtitle || "Release Highlights")}</h4>
        <ul class="highlight-list">
          ${highlights
            .map(
              (h) => `
              <li>
                <strong>${escapeHtml(h.title)}</strong>
                <span>${escapeHtml(h.summary)}</span>
              </li>`
            )
            .join("")}
        </ul>
      </div>`
    : "";

  const verifyBlock = device.fingerprints.length
    ? `
      <details class="verify-details">
        <summary>Official signing certificate SHA-256 fingerprint</summary>
        <div class="verify-fp">${escapeHtml(device.fingerprints.join("\n"))}</div>
      </details>`
    : "";

  detailEl.innerHTML = `
    <div class="detail-header">
      <div class="detail-title-group">
        <span class="device-row-brand">${escapeHtml(device.brand)}</span>
        <h3>${escapeHtml(device.name)}</h3>
        <div class="detail-subtitle">
          <span>Codename <code>${escapeHtml(device.codename)}</code></span>
          <span>·</span>
          <span>${escapeHtml(device.soc)}</span>
          <span>·</span>
          <span>Maintainer: <a href="${escapeHtml(device.maintainerUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;text-underline-offset:3px">${escapeHtml(device.maintainer)}</a></span>
        </div>
      </div>
      ${device.latest ? `<span class="badge-live">${escapeHtml(device.latest.type || "Official")}</span>` : `<span class="badge-soon">Registered</span>`}
    </div>

    <div class="detail-facts">
      <div class="fact-item">
        <span class="fact-label">Version</span>
        <span class="fact-value">PredatorOS ${escapeHtml(device.latest?.version || "1.0")}</span>
      </div>
      <div class="fact-item">
        <span class="fact-label">Android</span>
        <span class="fact-value">Android ${escapeHtml(sdkToAndroid(sdk))}</span>
      </div>
      <div class="fact-item">
        <span class="fact-label">Security Patch</span>
        <span class="fact-value">${patchRaw ? escapeHtml(formatPatchLevel(patchRaw)) : "—"}</span>
      </div>
      <div class="fact-item">
        <span class="fact-label">Build Date</span>
        <span class="fact-value">${device.latest ? escapeHtml(formatBuildDate(device.latest.datetime)) : "TBA"}</span>
      </div>
    </div>

    ${packageBlock}
    ${archiveBlock}
    ${highlightsBlock}
    ${verifyBlock}
  `;

  detailEl.querySelectorAll("[data-pkg-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedPackageMode = btn.dataset.pkgMode;
      renderDeviceDetail();
    });
  });
}

function syncSelectionFromHash() {
  const hash = window.location.hash;
  const match = /^#devices\/([A-Za-z0-9._-]+)$/.exec(hash);
  if (match && state.devices.some((d) => d.codename === match[1])) {
    state.selectedCodename = match[1];
  } else if (!state.selectedCodename && state.devices.length > 0) {
    state.selectedCodename = state.devices[0].codename;
  }
}

function renderAll() {
  updateHeroStats();
  renderBrandFilters();
  renderDeviceList();
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initRevealAnimations();

  document.getElementById("device-search")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderDeviceList();
  });

  window.addEventListener("hashchange", () => {
    syncSelectionFromHash();
    renderDeviceList();
  });

  loadLiveOtaData();
});
