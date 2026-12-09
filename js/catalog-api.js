const DATA_URL = "data/products.json";

let allProducts = [];
let activeCategory = "semua";

function formatRupiah(nilai) {
  return `Rp${nilai.toLocaleString("id-ID")}`;
}

function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", badgeClass: "badge-habis" };
  } else if (stok <= 5) {
    return { label: `Sisa ${stok}`, badgeClass: "badge-terbatas" };
  } else {
    return { label: `Tersedia (${stok})`, badgeClass: "badge-tersedia" };
  }
}

function createLoadingState() {
  const col = document.createElement("div");
  col.className = "col-12";

  const loadingBox = document.createElement("div");
  loadingBox.classList.add("catalog-loading");
  loadingBox.setAttribute("role", "status");
  loadingBox.setAttribute("aria-live", "polite");

  const spinner = document.createElement("div");
  spinner.classList.add("spinner");

  const text = document.createElement("p");
  text.textContent = "Memuat katalog produk Kopi Kampung...";

  loadingBox.append(spinner, text);
  col.append(loadingBox);
  return col;
}

function createEmptyState(kategori) {
  const col = document.createElement("div");
  col.className = "col-12";

  const emptyBox = document.createElement("div");
  emptyBox.classList.add("empty-state");
  emptyBox.setAttribute("role", "status");

  const title = document.createElement("p");
  title.classList.add("empty-title");

  const desc = document.createElement("p");
  desc.classList.add("empty-desc");

  if (!kategori || kategori.toLowerCase() === "semua") {
    title.textContent = "Belum ada produk yang tersedia saat ini.";
    desc.textContent = "Katalog produk sedang dalam pembaruan atau belum ada data yang dimuat. Silakan periksa kembali nanti.";
  } else {
    title.textContent = `Tidak ada produk untuk kategori "${kategori}".`;
    desc.textContent = "Silakan pilih kategori lain atau klik 'Semua' untuk melihat seluruh menu.";
  }

  emptyBox.append(title, desc);
  col.append(emptyBox);
  return col;
}

function createErrorState(pesan, onRetry) {
  const col = document.createElement("div");
  col.className = "col-12";

  const errorBox = document.createElement("div");
  errorBox.classList.add("catalog-error");
  errorBox.setAttribute("role", "alert");
  errorBox.setAttribute("aria-live", "assertive");

  const title = document.createElement("p");
  title.classList.add("error-title");
  title.textContent = "Gagal Memuat Katalog Produk";

  const desc = document.createElement("p");
  desc.classList.add("error-desc");
  desc.textContent = pesan || "Terjadi kesalahan saat mengambil data dari server.";

  const btnRetry = document.createElement("button");
  btnRetry.type = "button";
  btnRetry.classList.add("btn", "btn-primary", "btn-retry");
  btnRetry.textContent = "Coba Lagi";
  btnRetry.addEventListener("click", () => {
    if (typeof onRetry === "function") {
      onRetry();
    }
  });

  errorBox.append(title, desc, btnRetry);
  col.append(errorBox);
  return col;
}

function createProductCard(produk) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-md-4";

  const card = document.createElement("article");
  card.className = "card h-100 shadow-sm product-card";
  card.dataset.id = String(produk.id);

  if (produk.gambar) {
    const imgWrapper = document.createElement("div");
    imgWrapper.classList.add("product-card-image");

    const img = document.createElement("img");
    img.src = produk.gambar;
    img.alt = `Foto ${produk.nama}`;
    img.className = "card-img-top";
    img.loading = "lazy";
    img.width = 300;
    img.height = 180;

    imgWrapper.append(img);
    card.append(imgWrapper);
  }

  const cardBody = document.createElement("div");
  cardBody.className = "card-body d-flex flex-column p-3";

  const header = document.createElement("div");
  header.className = "product-card-header d-flex justify-content-between align-items-start gap-2 mb-2";

  const titleGroup = document.createElement("div");
  const cat = document.createElement("span");
  cat.className = "product-card-category d-block";
  cat.textContent = produk.kategori;

  const title = document.createElement("h3");
  title.className = "card-title h5 mb-0 product-card-title";
  title.textContent = produk.nama;

  titleGroup.append(cat, title);
  header.append(titleGroup);

  if (produk.isUnggulan) {
    const badgeUnggulan = document.createElement("span");
    badgeUnggulan.classList.add("badge", "badge-unggulan");
    badgeUnggulan.textContent = "★ Unggulan";
    header.append(badgeUnggulan);
  }

  const desc = document.createElement("p");
  desc.className = "card-text product-card-desc mb-0";
  desc.textContent = produk.deskripsi;

  cardBody.append(header, desc);

  const footer = document.createElement("div");
  footer.className = "card-footer bg-transparent border-top d-flex justify-content-between align-items-center gap-2 px-3 py-2 product-card-footer";

  const price = document.createElement("p");
  price.className = "product-card-price mb-0";
  price.textContent = formatRupiah(produk.harga);

  const status = statusStok(produk.stok);
  const badgeStok = document.createElement("span");
  badgeStok.classList.add("badge", status.badgeClass);
  badgeStok.textContent = status.label;

  footer.append(price, badgeStok);

  card.append(cardBody, footer);
  col.append(card);
  return col;
}

function renderProducts(itemsToRender, kategori = activeCategory) {
  const grid = document.querySelector("#produk-grid");
  const statusEl = document.querySelector("#status-katalog");
  if (!grid) return;

  const filtered = kategori === "semua"
    ? itemsToRender
    : itemsToRender.filter((p) => p.kategori.toLowerCase() === kategori.toLowerCase());

  if (statusEl) {
    if (filtered.length === 0 && (!kategori || kategori.toLowerCase() === "semua")) {
      statusEl.textContent = "Tidak ada produk yang tersedia (0 produk)";
    } else if (kategori === "semua") {
      statusEl.textContent = `Menampilkan semua produk (${filtered.length} produk)`;
    } else {
      statusEl.textContent = `Kategori "${kategori}": ${filtered.length} produk ditemukan`;
    }
  }

  if (filtered.length === 0) {
    grid.replaceChildren(createEmptyState(kategori));
    return;
  }

  const cards = filtered.map(createProductCard);
  grid.replaceChildren(...cards);
}

function renderRingkasan(products) {
  const elTotal = document.querySelector("#ringkasan-total");
  const elUnggulan = document.querySelector("#ringkasan-unggulan");
  const elTersedia = document.querySelector("#ringkasan-tersedia");
  const elHabis = document.querySelector("#ringkasan-habis");

  if (!elTotal) return;

  const total = products.length;
  const unggulan = products.filter((p) => p.isUnggulan).length;
  const tersedia = products.filter((p) => p.stok > 0).length;
  const habis = products.filter((p) => p.stok <= 0).length;

  elTotal.textContent = `${total} Menu`;
  if (elUnggulan) elUnggulan.textContent = `${unggulan} Menu`;
  if (elTersedia) elTersedia.textContent = `${tersedia} Menu`;
  if (elHabis) elHabis.textContent = `${habis} Menu`;
}

function renderProdukUnggulan(products) {
  const container = document.querySelector("#produk-unggulan");
  if (!container) return;

  const unggulanList = products.filter((p) => p.isUnggulan);
  const cards = unggulanList.map(createProductCard);
  container.replaceChildren(...cards);
}

function renderKatalogTable(products) {
  const tbody = document.querySelector("#tabel-produk-body");
  if (!tbody) return;

  const rows = products.map((produk) => {
    const status = statusStok(produk.stok);
    const badgeUnggulanHTML = produk.isUnggulan
      ? ` <span class="badge badge-unggulan">★ Unggulan</span>`
      : "";

    return `
      <tr class="${produk.isUnggulan ? 'baris-unggulan' : ''}">
        <th scope="row">
          <strong>${produk.nama}</strong>
          ${badgeUnggulanHTML}
        </th>
        <td>${produk.kategori}</td>
        <td>${produk.deskripsi}</td>
        <td><strong>${formatRupiah(produk.harga)}</strong></td>
        <td><span class="badge ${status.badgeClass}">${status.label}</span></td>
      </tr>
    `;
  }).join("");

  tbody.innerHTML = rows;
}

async function loadProducts(url = DATA_URL) {
  const grid = document.querySelector("#produk-grid");
  const statusEl = document.querySelector("#status-katalog");

  if (grid) {
    grid.replaceChildren(createLoadingState());
  }
  if (statusEl) {
    statusEl.textContent = "Mengambil data produk dari server...";
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText || "Gagal mengambil data katalog"}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Format JSON tidak valid: diharapkan array objek produk.");
    }

    allProducts = data;
    renderRingkasan(allProducts);
    renderProdukUnggulan(allProducts);
    renderKatalogTable(allProducts);
    renderProducts(allProducts, activeCategory);
    console.info(`[P13 Fetch API] Berhasil memuat ${allProducts.length} produk dari "${url}".`);
    return allProducts;
  } catch (error) {
    console.error("[P13 Fetch API] Error saat memuat produk:", error.message);
    if (grid) {
      grid.replaceChildren(createErrorState(error.message, () => loadProducts(url)));
    }
    if (statusEl) {
      statusEl.textContent = `Gagal memuat produk: ${error.message}`;
    }
    return null;
  }
}

function initCategoryFilter() {
  const filterButtons = document.querySelectorAll(".btn-filter");
  if (filterButtons.length === 0) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const kategori = event.currentTarget.dataset.filter;
      activeCategory = kategori;

      filterButtons.forEach((b) => b.classList.remove("is-active"));
      event.currentTarget.classList.add("is-active");

      renderProducts(allProducts, activeCategory);
    });
  });
}

function initNavToggle() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#nav-menu");
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    toggleBtn.setAttribute("aria-label", isExpanded ? "Buka menu navigasi" : "Tutup menu navigasi");
    navMenu.classList.toggle("is-active", !isExpanded);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Buka menu navigasi");
      navMenu.classList.remove("is-active");
      toggleBtn.focus();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initCategoryFilter();
  loadProducts();
});

export { loadProducts, renderProducts, renderRingkasan, renderProdukUnggulan, renderKatalogTable, DATA_URL };
