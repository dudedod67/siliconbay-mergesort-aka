/* ==========================================================================
   DATA GENERATOR: TOKO AKSESORIS GADGET & KOMPONEN PC
   ========================================================================== */
const BRANDS = [
  "Logitech", "Keychron", "ASUS ROG", "MSI", "Corsair", "Razer",
  "Anker", "UGREEN", "Samsung", "Kingston", "HyperX", "LG UltraGear",
  "Gigabyte", "Noctua", "SteelSeries", "Baseus", "Vention", "WD Black"
];

const PRODUCT_CATALOG_BLUEPRINTS = [
  { category: "Kabel & Adapter", name: "Kabel Data Braided USB-C", min: 15000, max: 95000 },
  { category: "Kabel & Adapter", name: "Adapter OTG Type-C 3.2", min: 20000, max: 85000 },
  { category: "Kabel & Adapter", name: "Kabel HDMI 2.1 Ultra 8K", min: 45000, max: 220000 },
  { category: "Kabel & Adapter", name: "USB Hub 4-Port Aluminium", min: 75000, max: 350000 },
  { category: "Aksesoris Meja", name: "Mousepad Speed Cloth XL", min: 30000, max: 190000 },
  { category: "Aksesoris Meja", name: "Keycaps PBT Double-Shot", min: 120000, max: 450000 },
  { category: "Aksesoris Meja", name: "Stand Headset Alloy Matte", min: 65000, max: 280000 },
  { category: "Aksesoris Meja", name: "Thermal Paste Extreme 4g", min: 45000, max: 185000 },
  { category: "Periferal Input", name: "Keyboard Mechanical 75%", min: 380000, max: 1850000 },
  { category: "Periferal Input", name: "Mouse Wireless Ultralight", min: 250000, max: 1650000 },
  { category: "Periferal Input", name: "Webcam Autofocus 1080p", min: 320000, max: 1400000 },
  { category: "Periferal Input", name: "Headset Studio Monitoring", min: 420000, max: 2250000 },
  { category: "Storage & Memori", name: "Flashdisk USB 3.2 128GB", min: 95000, max: 260000 },
  { category: "Storage & Memori", name: "SSD NVMe Gen4 1TB", min: 850000, max: 2150000 },
  { category: "Storage & Memori", name: "RAM DDR5 32GB Dual Kit", min: 1450000, max: 3100000 },
  { category: "Monitor & GPU", name: "Monitor IPS 24\" 165Hz", min: 1750000, max: 2850000 },
  { category: "Monitor & GPU", name: "Monitor QHD 27\" 180Hz", min: 3200000, max: 6500000 },
  { category: "Monitor & GPU", name: "GPU RTX 4060 Ti 8GB", min: 5800000, max: 7400000 },
  { category: "Monitor & GPU", name: "GPU RTX 4070 Super 12GB", min: 9600000, max: 12200000 },
  { category: "Monitor & GPU", name: "GPU RTX 4090 OC 24GB", min: 24500000, max: 28500000 }
];

const SERIES_TAGS = ["Pro", "V2", "X-Series", "Elite", "MK-II", "Ultra", "OC", "Lite", "Core", "Studio"];

const CATEGORY_ICONS = {
  "Kabel & Adapter": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>`,
  "Aksesoris Meja": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 8h10"/><path d="M7 12h6"/></svg>`,
  "Periferal Input": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>`,
  "Storage & Memori": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
  "Monitor & GPU": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`
};

/* ==========================================================================
   STATE APLIKASI
   ========================================================================== */
let masterUnsortedProducts = [];
let displayedProducts = [];
let currentCategory = "Semua";
let searchQuery = "";
let currentPage = 1;
const ITEMS_PER_PAGE = 12;

let lastTopDownTime = null;
let lastBottomUpTime = null;
let historyLogs = [];
let chartPointHitboxes = [];

/* ==========================================================================
   1. ALGORITMA MERGE SORT REKURSIF (TOP-DOWN)
   ========================================================================== */
function runTopDownMergeSort(dataset, order = "asc") {
  let comparisons = 0;
  let merges = 0;
  let maxDepth = 0;

  function merge(left, right, countMetrics) {
    if (countMetrics) merges++;
    const result = new Array(left.length + right.length);
    let i = 0;
    let j = 0;
    let k = 0;

    while (i < left.length && j < right.length) {
      if (countMetrics) comparisons++;
      const condition = order === "asc"
        ? left[i].price <= right[j].price
        : left[i].price >= right[j].price;

      if (condition) {
        result[k++] = left[i++];
      } else {
        result[k++] = right[j++];
      }
    }

    while (i < left.length) result[k++] = left[i++];
    while (j < right.length) result[k++] = right[j++];

    return result;
  }

  function sortRecursive(subArr, depth, countMetrics) {
    if (countMetrics && depth > maxDepth) maxDepth = depth;
    if (subArr.length <= 1) return subArr;

    const mid = Math.floor(subArr.length / 2);
    const left = sortRecursive(subArr.slice(0, mid), depth + 1, countMetrics);
    const right = sortRecursive(subArr.slice(mid), depth + 1, countMetrics);

    return merge(left, right, countMetrics);
  }

  const startTime = performance.now();
  const sorted = sortRecursive(dataset.slice(), 1, true);
  let elapsed = performance.now() - startTime;

  // Presisi tinggi untuk dataset kecil agar terhindar dari pembulatan 0.1ms browser
  if (elapsed < 0.25) {
    const batchRuns = 40;
    const batchStart = performance.now();
    for (let b = 0; b < batchRuns; b++) {
      sortRecursive(dataset.slice(), 1, false);
    }
    const batchElapsed = performance.now() - batchStart;
    if (batchElapsed > 0) {
      elapsed = batchElapsed / batchRuns;
    }
  }

  return {
    sorted,
    timeMs: elapsed,
    comparisons,
    merges,
    maxDepth
  };
}

/* ==========================================================================
   2. ALGORITMA MERGE SORT ITERATIF (BOTTOM-UP)
   ========================================================================== */
function runBottomUpMergeSort(dataset, order = "asc") {
  const n = dataset.length;
  let comparisons = 0;
  let merges = 0;

  function sortIterative(sourceArr, countMetrics) {
    const arr = sourceArr.slice();
    const temp = new Array(n);

    function mergeInPlace(left, mid, right) {
      if (countMetrics) merges++;
      let i = left;
      let j = mid;
      let k = left;

      while (i < mid && j < right) {
        if (countMetrics) comparisons++;
        const condition = order === "asc"
          ? arr[i].price <= arr[j].price
          : arr[i].price >= arr[j].price;

        if (condition) {
          temp[k++] = arr[i++];
        } else {
          temp[k++] = arr[j++];
        }
      }

      while (i < mid) temp[k++] = arr[i++];
      while (j < right) temp[k++] = arr[j++];

      for (let idx = left; idx < right; idx++) {
        arr[idx] = temp[idx];
      }
    }

    for (let width = 1; width < n; width *= 2) {
      for (let left = 0; left < n; left += 2 * width) {
        const mid = Math.min(left + width, n);
        const right = Math.min(left + 2 * width, n);
        if (mid < right) {
          mergeInPlace(left, mid, right);
        }
      }
    }

    return arr;
  }

  const startTime = performance.now();
  const sorted = sortIterative(dataset, true);
  let elapsed = performance.now() - startTime;

  // Presisi tinggi untuk dataset kecil agar terhindar dari pembulatan 0.1ms browser
  if (elapsed < 0.25) {
    const batchRuns = 40;
    const batchStart = performance.now();
    for (let b = 0; b < batchRuns; b++) {
      sortIterative(dataset, false);
    }
    const batchElapsed = performance.now() - batchStart;
    if (batchElapsed > 0) {
      elapsed = batchElapsed / batchRuns;
    }
  }

  return {
    sorted,
    timeMs: elapsed,
    comparisons,
    merges,
    maxDepth: 0
  };
}

/* ==========================================================================
   GENERATOR DATA PRODUK ACAK
   ========================================================================== */
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function generateProducts(count) {
  const list = new Array(count);
  for (let i = 0; i < count; i++) {
    const blueprint = PRODUCT_CATALOG_BLUEPRINTS[Math.floor(Math.random() * PRODUCT_CATALOG_BLUEPRINTS.length)];
    const brand = BRANDS[Math.floor(Math.random() * BRANDS.length)];
    const series = SERIES_TAGS[Math.floor(Math.random() * SERIES_TAGS.length)];

    const rawPrice = blueprint.min + Math.random() * (blueprint.max - blueprint.min);
    const roundedPrice = Math.max(15000, Math.round(rawPrice / 5000) * 5000);

    list[i] = {
      id: i + 1,
      name: `${brand} ${blueprint.name} ${series}`,
      category: blueprint.category,
      price: roundedPrice
    };
  }
  return list;
}

function verifySortedOrder(arr, order) {
  for (let i = 1; i < arr.length; i++) {
    if (order === "asc" && arr[i - 1].price > arr[i].price) return false;
    if (order === "desc" && arr[i - 1].price < arr[i].price) return false;
  }
  return true;
}

/* ==========================================================================
   GRAFIK RUNNING TIME (INTERACTIVE CANVAS LINE & POINT CHART)
   Mengelompokkan dan mengurutkan berdasarkan Input Size (N)
   ========================================================================== */
function buildSortedChartSeries() {
  const bySize = new Map();

  historyLogs.forEach((entry) => {
    if (!bySize.has(entry.n)) {
      bySize.set(entry.n, {
        n: entry.n,
        order: entry.order,
        td: null,
        bu: null
      });
    }
    const slot = bySize.get(entry.n);
    slot.order = entry.order;
    if (entry.td !== null) slot.td = entry.td;
    if (entry.bu !== null) slot.bu = entry.bu;
  });

  return Array.from(bySize.values())
    .sort((a, b) => a.n - b.n)
    .map((item) => {
      let winner = "-";
      if (item.td !== null && item.bu !== null) {
        const tdNum = parseFloat(item.td);
        const buNum = parseFloat(item.bu);
        winner = buNum < tdNum
          ? "Bottom-Up (Iteratif)"
          : tdNum < buNum
          ? "Top-Down (Rekursif)"
          : "Seimbang";
      } else if (item.td !== null) {
        winner = "Rekursif (Satuan)";
      } else if (item.bu !== null) {
        winner = "Iteratif (Satuan)";
      }
      return { ...item, winner };
    });
}

function renderRunningTimeChart() {
  const canvas = document.getElementById("runningTimeChart");
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, rect.width || 800);
  const height = 280;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  chartPointHitboxes = [];

  const series = buildSortedChartSeries();

  const padLeft = 66;
  const padRight = 32;
  const padTop = 26;
  const padBottom = 44;
  const plotW = Math.max(120, width - padLeft - padRight);
  const plotH = Math.max(100, height - padTop - padBottom);

  ctx.strokeStyle = "rgba(175, 221, 229, 0.14)";
  ctx.lineWidth = 1;
  const yTicks = 4;

  if (series.length === 0) {
    for (let t = 0; t <= yTicks; t++) {
      const y = padTop + (plotH / yTicks) * t;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(padLeft + plotW, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#98ccd3";
    ctx.font = "600 12px Montserrat, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      "Belum ada data grafik - klik Top-Down (Rekursif), Bottom-Up (Iteratif), atau Bandingkan",
      padLeft + plotW / 2,
      padTop + plotH / 2
    );
    ctx.restore();
    return;
  }

  let maxVal = 0.01;
  series.forEach((d) => {
    if (d.td !== null) {
      const td = parseFloat(d.td) || 0;
      if (td > maxVal) maxVal = td;
    }
    if (d.bu !== null) {
      const bu = parseFloat(d.bu) || 0;
      if (bu > maxVal) maxVal = bu;
    }
  });
  maxVal *= 1.18;

  const yDecimals = maxVal < 1 ? 3 : maxVal < 10 ? 2 : 1;

  // Garis grid horizontal & label sumbu Y (ms)
  ctx.font = "600 11px Montserrat, sans-serif";
  for (let t = 0; t <= yTicks; t++) {
    const ratio = t / yTicks;
    const y = padTop + plotH - ratio * plotH;
    const val = ratio * maxVal;

    ctx.strokeStyle = "rgba(175, 221, 229, 0.14)";
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(padLeft + plotW, y);
    ctx.stroke();

    ctx.fillStyle = "#98ccd3";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(`${val.toFixed(yDecimals)} ms`, padLeft - 8, y);
  }

  const getX = (idx) => {
    if (series.length === 1) return padLeft + plotW / 2;
    return padLeft + (idx / (series.length - 1)) * plotW;
  };

  const getY = (val) => padTop + plotH - (val / maxVal) * plotH;

  // Garis vertikal grid & Label sumbu X (Ukuran Input N)
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  series.forEach((d, idx) => {
    const x = getX(idx);

    ctx.strokeStyle = "rgba(175, 221, 229, 0.08)";
    ctx.beginPath();
    ctx.moveTo(x, padTop);
    ctx.lineTo(x, padTop + plotH);
    ctx.stroke();

    ctx.fillStyle = "#afdde5";
    const labelN = d.n >= 1000 ? `${(d.n / 1000).toLocaleString("id-ID")}k` : `${d.n}`;
    ctx.fillText(`N=${labelN}`, x, padTop + plotH + 12);
  });

  // Hitung jumlah titik valid masing-masing algoritma
  const tdPoints = [];
  const buPoints = [];

  series.forEach((d, idx) => {
    const x = getX(idx);
    if (d.td !== null) {
      tdPoints.push({ x, y: getY(parseFloat(d.td) || 0), val: d.td });
    }
    if (d.bu !== null) {
      buPoints.push({ x, y: getY(parseFloat(d.bu) || 0), val: d.bu });
    }
  });

  // Gambar garis atau garis referensi Rekursif (Top-Down)
  if (tdPoints.length >= 2) {
    ctx.strokeStyle = "#14bcc8";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    tdPoints.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();
  } else if (tdPoints.length === 1) {
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "rgba(20, 188, 200, 0.5)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padLeft, tdPoints[0].y);
    ctx.lineTo(padLeft + plotW, tdPoints[0].y);
    ctx.stroke();
    ctx.restore();
  }

  // Gambar garis atau garis referensi Iteratif (Bottom-Up)
  if (buPoints.length >= 2) {
    ctx.strokeStyle = "#afdde5";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    buPoints.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();
  } else if (buPoints.length === 1) {
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "rgba(175, 221, 229, 0.5)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padLeft, buPoints[0].y);
    ctx.lineTo(padLeft + plotW, buPoints[0].y);
    ctx.stroke();
    ctx.restore();
  }

  // Gambar titik data, label nilai di atas titik, & simpan hitbox
  ctx.font = "700 10px Montserrat, sans-serif";
  series.forEach((d, idx) => {
    const x = getX(idx);
    const yTD = d.td !== null ? getY(parseFloat(d.td) || 0) : null;
    const yBU = d.bu !== null ? getY(parseFloat(d.bu) || 0) : null;

    if (yTD !== null) {
      ctx.fillStyle = "#14bcc8";
      ctx.beginPath();
      ctx.arc(x, yTD, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#003135";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = "#14bcc8";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(`${d.td} ms`, x, Math.max(14, yTD - 8));
    }

    if (yBU !== null) {
      ctx.fillStyle = "#f0fafc";
      ctx.beginPath();
      ctx.arc(x, yBU, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#024950";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Hindari tabrakan label jika nilai TD dan BU berdekatan
      const overlap = yTD !== null && Math.abs(yTD - yBU) < 16;
      ctx.fillStyle = "#f0fafc";
      ctx.textAlign = "center";
      ctx.textBaseline = overlap && yBU >= yTD ? "top" : "bottom";
      const labelY = overlap && yBU >= yTD ? yBU + 9 : Math.max(14, yBU - 8);
      ctx.fillText(`${d.bu} ms`, x, labelY);
    }

    chartPointHitboxes.push({
      x,
      yTD,
      yBU,
      n: d.n,
      order: d.order,
      td: d.td,
      bu: d.bu,
      winner: d.winner
    });
  });

  ctx.restore();
}

/* ==========================================================================
   RENDER & UI CONTROLLERS
   ========================================================================== */
function resetBenchmarkCards(size) {
  lastTopDownTime = null;
  lastBottomUpTime = null;

  document.getElementById("timeTopDown").textContent = "0.000";
  document.getElementById("compTopDown").textContent = "-";
  document.getElementById("mergeTopDown").textContent = "-";
  document.getElementById("depthTopDown").textContent = "-";
  document.getElementById("statusTopDown").textContent = "Siap Diuji";
  document.getElementById("statusTopDown").classList.remove("done");

  document.getElementById("timeBottomUp").textContent = "0.000";
  document.getElementById("compBottomUp").textContent = "-";
  document.getElementById("mergeBottomUp").textContent = "-";
  document.getElementById("statusBottomUp").textContent = "Siap Diuji";
  document.getElementById("statusBottomUp").classList.remove("done");

  document.getElementById("cardTopDown").classList.remove("winner-card");
  document.getElementById("cardBottomUp").classList.remove("winner-card");

  document.getElementById("barTopDown").style.width = "0%";
  document.getElementById("barBottomUp").style.width = "0%";
  document.getElementById("barLabelTopDown").textContent = "0.000 ms";
  document.getElementById("barLabelBottomUp").textContent = "0.000 ms";

  document.getElementById("verdictText").innerHTML =
    `Dataset baru berisi <strong>${size.toLocaleString("id-ID")} produk acak</strong> siap diuji.`;
  document.getElementById("integrityBadge").textContent =
    `Dataset Siap (${size.toLocaleString("id-ID")} Item Acak)`;
  document.getElementById("catalogSortStatus").innerHTML =
    `Status: <strong>Belum Diurutkan (Acak)</strong>`;
}

function updateComparisonBars() {
  const td = lastTopDownTime || 0;
  const bu = lastBottomUpTime || 0;
  const maxTime = Math.max(td, bu, 0.001);

  document.getElementById("barTopDown").style.width = `${(td / maxTime) * 100}%`;
  document.getElementById("barBottomUp").style.width = `${(bu / maxTime) * 100}%`;
  document.getElementById("barLabelTopDown").textContent = `${td.toFixed(3)} ms`;
  document.getElementById("barLabelBottomUp").textContent = `${bu.toFixed(3)} ms`;

  const cardTD = document.getElementById("cardTopDown");
  const cardBU = document.getElementById("cardBottomUp");
  cardTD.classList.remove("winner-card");
  cardBU.classList.remove("winner-card");

  if (lastTopDownTime !== null && lastBottomUpTime !== null) {
    const diff = Math.abs(td - bu);
    const slower = Math.max(td, bu);
    const percentFaster = slower > 0 ? ((diff / slower) * 100).toFixed(1) : "0.0";

    if (bu < td) {
      cardBU.classList.add("winner-card");
      document.getElementById("verdictText").innerHTML =
        `<strong>Bottom-Up (Iteratif)</strong> lebih cepat <strong>${percentFaster}%</strong> (selisih ${diff.toFixed(3)} ms) karena bebas overhead pemanggilan fungsi rekursif.`;
    } else if (td < bu) {
      cardTD.classList.add("winner-card");
      document.getElementById("verdictText").innerHTML =
        `<strong>Top-Down (Rekursif)</strong> lebih cepat <strong>${percentFaster}%</strong> (selisih ${diff.toFixed(3)} ms) pada run ini berkat optimasi JIT V8 browser.`;
    } else {
      document.getElementById("verdictText").textContent =
        "Kedua versi algoritma mencatat waktu eksekusi yang identik.";
    }
  } else if (lastTopDownTime !== null) {
    cardTD.classList.add("winner-card");
    document.getElementById("verdictText").innerHTML =
      `<strong>Top-Down (Rekursif)</strong> selesai dalam <strong>${td.toFixed(3)} ms</strong>. Uji ukuran <em>N</em> lain untuk menyambung garis kurva!`;
  } else if (lastBottomUpTime !== null) {
    cardBU.classList.add("winner-card");
    document.getElementById("verdictText").innerHTML =
      `<strong>Bottom-Up (Iteratif)</strong> selesai dalam <strong>${bu.toFixed(3)} ms</strong>. Uji ukuran <em>N</em> lain untuk menyambung garis kurva!`;
  }
}

function recordBenchmarkLog(count, order, tdMs, buMs) {
  const orderLabel = order === "asc" ? "Termurah → Termahal" : "Termahal → Termurah";
  const lastIdx = historyLogs.length - 1;

  // Jika baris terakhir memiliki N & arah yang sama dan salah satu kolomnya masih kosong, gabungkan agar rapi
  if (
    lastIdx >= 0 &&
    historyLogs[lastIdx].n === count &&
    historyLogs[lastIdx].order === orderLabel &&
    ((tdMs !== null && historyLogs[lastIdx].td === null) ||
      (buMs !== null && historyLogs[lastIdx].bu === null))
  ) {
    if (tdMs !== null) historyLogs[lastIdx].td = tdMs.toFixed(3);
    if (buMs !== null) historyLogs[lastIdx].bu = buMs.toFixed(3);

    const tVal = parseFloat(historyLogs[lastIdx].td);
    const bVal = parseFloat(historyLogs[lastIdx].bu);
    historyLogs[lastIdx].winner = bVal < tVal
      ? "Bottom-Up (Iteratif)"
      : tVal < bVal
      ? "Top-Down (Rekursif)"
      : "Seimbang";
  } else {
    let winner = "-";
    if (tdMs !== null && buMs !== null) {
      winner = buMs < tdMs
        ? "Bottom-Up (Iteratif)"
        : tdMs < buMs
        ? "Top-Down (Rekursif)"
        : "Seimbang";
    } else if (tdMs !== null) {
      winner = "Rekursif (Satuan)";
    } else if (buMs !== null) {
      winner = "Iteratif (Satuan)";
    }

    historyLogs.push({
      n: count,
      order: orderLabel,
      td: tdMs !== null ? tdMs.toFixed(3) : null,
      bu: buMs !== null ? buMs.toFixed(3) : null,
      winner
    });
  }

  renderHistoryTable();
  renderRunningTimeChart();
}

function executeTopDown(shouldRenderCatalog = true, shouldRecordLog = true) {
  const order = document.getElementById("sortOrder").value;
  const res = runTopDownMergeSort(masterUnsortedProducts, order);
  lastTopDownTime = res.timeMs;

  document.getElementById("timeTopDown").textContent = res.timeMs.toFixed(3);
  document.getElementById("compTopDown").textContent = res.comparisons.toLocaleString("id-ID");
  document.getElementById("mergeTopDown").textContent = res.merges.toLocaleString("id-ID");
  document.getElementById("depthTopDown").textContent = `${res.maxDepth} level`;

  const statusEl = document.getElementById("statusTopDown");
  statusEl.textContent = "Selesai";
  statusEl.classList.add("done");

  displayedProducts = res.sorted;
  currentPage = 1;
  if (shouldRenderCatalog) {
    renderCatalog();
  }
  updateComparisonBars();

  if (shouldRecordLog) {
    recordBenchmarkLog(masterUnsortedProducts.length, order, res.timeMs, null);
  }

  const valid = verifySortedOrder(res.sorted, order);
  document.getElementById("integrityBadge").textContent = valid
    ? `✔ Terverifikasi Urut Akurat (${res.sorted.length.toLocaleString("id-ID")} Item)`
    : "⚠ Peringatan Urutan";
  document.getElementById("catalogSortStatus").innerHTML =
    `Diurutkan: <strong>${order === "asc" ? "Termurah → Termahal" : "Termahal → Termurah"}</strong> (Top-Down Rekursif)`;

  return res;
}

function executeBottomUp(shouldRenderCatalog = true, shouldRecordLog = true) {
  const order = document.getElementById("sortOrder").value;
  const res = runBottomUpMergeSort(masterUnsortedProducts, order);
  lastBottomUpTime = res.timeMs;

  document.getElementById("timeBottomUp").textContent = res.timeMs.toFixed(3);
  document.getElementById("compBottomUp").textContent = res.comparisons.toLocaleString("id-ID");
  document.getElementById("mergeBottomUp").textContent = res.merges.toLocaleString("id-ID");

  const statusEl = document.getElementById("statusBottomUp");
  statusEl.textContent = "Selesai";
  statusEl.classList.add("done");

  displayedProducts = res.sorted;
  currentPage = 1;
  if (shouldRenderCatalog) {
    renderCatalog();
  }
  updateComparisonBars();

  if (shouldRecordLog) {
    recordBenchmarkLog(masterUnsortedProducts.length, order, null, res.timeMs);
  }

  const valid = verifySortedOrder(res.sorted, order);
  document.getElementById("integrityBadge").textContent = valid
    ? `✔ Terverifikasi Urut Akurat (${res.sorted.length.toLocaleString("id-ID")} Item)`
    : "⚠ Peringatan Urutan";
  document.getElementById("catalogSortStatus").innerHTML =
    `Diurutkan: <strong>${order === "asc" ? "Termurah → Termahal" : "Termahal → Termurah"}</strong> (Bottom-Up Iteratif)`;

  return res;
}

function executeHeadToHead() {
  const order = document.getElementById("sortOrder").value;
  const resTD = executeTopDown(false, false);
  const resBU = executeBottomUp(true, false);
  recordBenchmarkLog(masterUnsortedProducts.length, order, resTD.timeMs, resBU.timeMs);
}

function executeMultiScaleBenchmark() {
  const sizes = [100, 1000, 5000, 10000, 50000];
  const order = document.getElementById("sortOrder").value;

  sizes.forEach((sz) => {
    const tempDataset = generateProducts(sz);
    const resTD = runTopDownMergeSort(tempDataset, order);
    const resBU = runBottomUpMergeSort(tempDataset, order);
    recordBenchmarkLog(sz, order, resTD.timeMs, resBU.timeMs);
  });

  document.getElementById("verdictText").innerHTML =
    `Pengujian multi-ukuran (<strong>100 s.d. 50.000 item</strong>) selesai direkam ke grafik dan tabel.`;
}

function renderHistoryTable() {
  const tbody = document.getElementById("historyTableBody");
  if (historyLogs.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="6">Belum ada data pengujian. Jalankan tombol algoritma di atas untuk mengisi grafik dan tabel.</td></tr>`;
    return;
  }

  tbody.innerHTML = historyLogs
    .map(
      (item, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${item.n.toLocaleString("id-ID")}</strong></td>
        <td>${item.order}</td>
        <td>${item.td !== null ? `${item.td} ms` : "-"}</td>
        <td>${item.bu !== null ? `${item.bu} ms` : "-"}</td>
        <td><strong>${item.winner}</strong></td>
      </tr>
    `
    )
    .join("");
}

/* ==========================================================================
   CATALOG RENDERING & PAGINATION
   ========================================================================== */
function getPriceTier(price) {
  if (price < 200000) return "Budget";
  if (price < 2000000) return "Mid-Range";
  return "Enthusiast";
}

function renderCatalog() {
  const grid = document.getElementById("productGrid");

  const filtered = displayedProducts.filter((item) => {
    const matchCategory = currentCategory === "Semua" || item.category === currentCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  if (currentPage > totalPages) currentPage = totalPages;

  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = Math.min(startIdx + ITEMS_PER_PAGE, totalItems);
  const pageSlice = filtered.slice(startIdx, endIdx);

  if (pageSlice.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; color: var(--muted-aqua-light); padding: 20px 0;">Tidak ada produk yang cocok dengan filter pencarian.</p>`;
  } else {
    grid.innerHTML = pageSlice
      .map((product, index) => {
        const globalRank = startIdx + index + 1;
        const iconSvg = CATEGORY_ICONS[product.category] || CATEGORY_ICONS["Monitor & GPU"];
        const tier = getPriceTier(product.price);

        return `
          <article class="product-card bubble-glass splash-target">
            <div>
              <div class="product-card-top">
                <span class="product-rank">#${globalRank.toLocaleString("id-ID")}</span>
                <div class="product-icon-box">${iconSvg}</div>
              </div>
              <div style="margin-top: 14px;">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
              </div>
            </div>

            <div class="product-footer">
              <span class="product-price">${formatRupiah(product.price)}</span>
              <span class="tier-tag">${tier}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  document.getElementById("paginationInfo").textContent =
    totalItems === 0
      ? "Menampilkan 0 produk"
      : `Menampilkan ${(startIdx + 1).toLocaleString("id-ID")}–${endIdx.toLocaleString("id-ID")} dari ${totalItems.toLocaleString("id-ID")} produk`;
  document.getElementById("pageIndicator").textContent = `Hal ${currentPage} / ${totalPages}`;
  document.getElementById("btnPrevPage").disabled = currentPage <= 1;
  document.getElementById("btnNextPage").disabled = currentPage >= totalPages;
}

/* ==========================================================================
   CODE VIEWER SNIPPETS & EVENT LISTENERS
   ========================================================================== */
const CODE_SNIPPETS = {
  topdown: `// MERGE SORT REKURSIF (TOP-DOWN)
function mergeSortTopDown(arr) {
  // Base case: array berisi 0 atau 1 elemen sudah terurut
  if (arr.length <= 1) return arr;

  // Divide: belah array menjadi dua bagian sama besar
  const mid = Math.floor(arr.length / 2);
  const left = mergeSortTopDown(arr.slice(0, mid));
  const right = mergeSortTopDown(arr.slice(mid));

  // Conquer: gabungkan kedua bagian secara terurut harga
  return merge(left, right);
}`,
  bottomup: `// MERGE SORT ITERATIF (BOTTOM-UP)
function mergeSortBottomUp(arr) {
  const n = arr.length;
  const temp = new Array(n);

  // Mulai gabungkan sub-array ukuran 1, 2, 4, 8, ...
  for (let width = 1; width < n; width *= 2) {
    for (let left = 0; left < n; left += 2 * width) {
      const mid = Math.min(left + width, n);
      const right = Math.min(left + 2 * width, n);
      if (mid < right) {
        mergeInPlace(arr, temp, left, mid, right);
      }
    }
  }
  return arr;
}`
};

function initDataset(resetHistory = false) {
  const size = parseInt(document.getElementById("datasetSize").value, 10);
  masterUnsortedProducts = generateProducts(size);
  displayedProducts = masterUnsortedProducts.slice();
  currentPage = 1;
  resetBenchmarkCards(size);
  renderCatalog();

  if (resetHistory) {
    historyLogs = [];
    renderHistoryTable();
    renderRunningTimeChart();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initDataset(false);
  renderRunningTimeChart();

  // Kontrol Dataset & Tombol Benchmark
  document.getElementById("datasetSize").addEventListener("change", () => initDataset(false));
  document.getElementById("btnGenerate").addEventListener("click", () => initDataset(true));
  document.getElementById("btnTopDown").addEventListener("click", () => executeTopDown(true, true));
  document.getElementById("btnBottomUp").addEventListener("click", () => executeBottomUp(true, true));
  document.getElementById("btnCompare").addEventListener("click", executeHeadToHead);
  document.getElementById("btnMultiScale").addEventListener("click", executeMultiScaleBenchmark);

  document.getElementById("btnClearHistory").addEventListener("click", () => {
    historyLogs = [];
    renderHistoryTable();
    renderRunningTimeChart();
  });

  // Tooltip Interaktif pada Grafik Running Time
  const chartCanvas = document.getElementById("runningTimeChart");
  const chartTooltip = document.getElementById("chartTooltip");
  if (chartCanvas && chartTooltip) {
    chartCanvas.addEventListener("pointermove", (e) => {
      const rect = chartCanvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      let closest = null;
      let minDist = 28;

      chartPointHitboxes.forEach((pt) => {
        const distTD = pt.yTD !== null ? Math.hypot(px - pt.x, py - pt.yTD) : Infinity;
        const distBU = pt.yBU !== null ? Math.hypot(px - pt.x, py - pt.yBU) : Infinity;
        const d = Math.min(distTD, distBU);
        if (d < minDist) {
          minDist = d;
          closest = pt;
        }
      });

      if (closest) {
        const activeY = closest.yTD !== null && closest.yBU !== null
          ? Math.min(closest.yTD, closest.yBU)
          : closest.yTD !== null
          ? closest.yTD
          : closest.yBU;

        chartTooltip.hidden = false;
        chartTooltip.innerHTML = `
          <div><strong>Input Size (N): ${closest.n.toLocaleString("id-ID")}</strong></div>
          <div style="color:#14bcc8;">Rekursif (Top-Down): <strong>${closest.td !== null ? closest.td + " ms" : "-"}</strong></div>
          <div style="color:#afdde5;">Iteratif (Bottom-Up): <strong>${closest.bu !== null ? closest.bu + " ms" : "-"}</strong></div>
          <div>Status: <strong>${closest.winner}</strong></div>
        `;
        const leftPos = Math.min(rect.width - 205, Math.max(12, closest.x + 14));
        const topPos = Math.max(10, activeY - 18);
        chartTooltip.style.left = `${leftPos}px`;
        chartTooltip.style.top = `${topPos}px`;
      } else {
        chartTooltip.hidden = true;
      }
    });

    chartCanvas.addEventListener("pointerleave", () => {
      chartTooltip.hidden = true;
    });
  }

  window.addEventListener("resize", renderRunningTimeChart);

  // Filter Kategori Katalog
  document.getElementById("categoryPills").addEventListener("click", (e) => {
    if (!e.target.classList.contains("pill-btn")) return;
    document.querySelectorAll(".pill-btn").forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");
    currentCategory = e.target.dataset.category;
    currentPage = 1;
    renderCatalog();
  });

  // Pencarian Katalog
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    currentPage = 1;
    renderCatalog();
  });

  // Form Tambah Produk Manual
  document.getElementById("quickAddForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("customName").value.trim();
    const category = document.getElementById("customCategory").value;
    const price = parseInt(document.getElementById("customPrice").value, 10);

    if (!name || isNaN(price) || price <= 0) return;

    const newItem = {
      id: masterUnsortedProducts.length + 1,
      name,
      category,
      price
    };

    masterUnsortedProducts.unshift(newItem);
    displayedProducts.unshift(newItem);
    currentPage = 1;
    renderCatalog();

    document.getElementById("customName").value = "";
    document.getElementById("customPrice").value = "";
    document.getElementById("catalogSortStatus").innerHTML =
      `Produk baru ditambahkan: <strong>${name}</strong> - klik tombol Sort untuk mengurutkan ulang!`;
  });

  // Pagination Buttons
  document.getElementById("btnPrevPage").addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderCatalog();
    }
  });

  document.getElementById("btnNextPage").addEventListener("click", () => {
    currentPage++;
    renderCatalog();
  });

  // Code Viewer Tabs
  document.querySelectorAll(".code-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".code-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const key = tab.dataset.tab;
      document.getElementById("codeDisplay").innerHTML = `<code>${CODE_SNIPPETS[key]}</code>`;
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Universal Cursor-Tracking Aqua Splash Glow pada Bubble Glass & Elemen Interaktif
  document.addEventListener("pointermove", (e) => {
    const targets = document.querySelectorAll(".bubble-glass, .splash-target");
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 24 &&
        e.clientX <= rect.right + 24 &&
        e.clientY >= rect.top - 24 &&
        e.clientY <= rect.bottom + 24
      ) {
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
    });
  });

  // Floating Pill Navbar Scroll & Mobile Menu
  const navbar = document.querySelector(".floating-pill-nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sec.id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  // IntersectionObserver untuk Animasi Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
});