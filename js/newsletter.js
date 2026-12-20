document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "kopi_kampung_preferensi_v1";

  const newsletterForm = document.querySelector("#newsletterForm");
  const emailInput = document.querySelector("#newsletterEmail");
  const emailError = document.querySelector("#newsletterEmail-error");
  const kategoriSelect = document.querySelector("#preferensiKategori");
  const promoCheckbox = document.querySelector("#langgananPromo");
  const statusBox = document.querySelector("#newsletterStatus");
  const savedContent = document.querySelector("#savedPreferenceContent");
  const hapusBtn = document.querySelector("#hapusPreferensiBtn");

  if (!newsletterForm) return;

  function simpanPreferensiKeStorage(data) {
    try {
      const serialized = JSON.stringify(data);
      localStorage.setItem(STORAGE_KEY, serialized);
      console.info("[localStorage] Berhasil menyimpan preferensi:", data);
      return true;
    } catch (error) {
      console.warn("[localStorage] Gagal menyimpan preferensi ke localStorage:", error);
      return false;
    }
  }

  function bacaPreferensiDariStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || typeof parsed.email !== "string") {
        return null;
      }
      console.info("[P12 localStorage] Berhasil membaca preferensi tersimpan:", parsed);
      return parsed;
    } catch (error) {
      console.warn("[localStorage] Data preferensi pada localStorage tidak valid:", error);
      return null;
    }
  }

  function renderTampilanPreferensi(data) {
    if (!savedContent) return;

    if (!data) {
      savedContent.textContent = "Belum ada preferensi yang tersimpan di peramban ini.";
      return;
    }

    const formattedWaktu = data.disimpanPada
      ? new Date(data.disimpanPada).toLocaleString("id-ID", {
          dateStyle: "medium",
          timeStyle: "short"
        })
      : "-";

    const fragment = document.createDocumentFragment();
    const lines = [
      ["Email:", data.email],
      ["Minat Menu:", data.kategoriMinat || "Semua Menu"],
      ["Langganan Promo:", data.terimaPromo ? "Ya (Aktif)" : "Tidak"]
    ];

    lines.forEach(([label, val]) => {
      const strong = document.createElement("strong");
      strong.textContent = label;
      fragment.append(strong, document.createTextNode(` ${val}`), document.createElement("br"));
    });

    const small = document.createElement("small");
    small.style.color = "var(--color-text-muted)";
    small.textContent = `Tersimpan pada: ${formattedWaktu}`;
    fragment.append(small);

    savedContent.replaceChildren(fragment);

    if (emailInput) emailInput.value = data.email || "";
    if (kategoriSelect) kategoriSelect.value = data.kategoriMinat || "Semua Menu";
    if (promoCheckbox) promoCheckbox.checked = Boolean(data.terimaPromo);
  }

  function hapusPreferensiDariStorage() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      console.info("[localStorage] Preferensi berhasil dihapus.");
      return true;
    } catch (error) {
      console.warn("[localStorage] Gagal menghapus preferensi:", error);
      return false;
    }
  }

  const dataAwal = bacaPreferensiDariStorage();
  renderTampilanPreferensi(dataAwal);

  if (emailInput && emailError) {
    emailInput.addEventListener("input", () => {
      emailInput.setCustomValidity("");
      if (emailInput.getAttribute("aria-invalid") === "true") {
        if (emailInput.checkValidity() && emailInput.value.trim().length > 0) {
          emailError.textContent = "";
          emailInput.classList.remove("is-invalid");
          emailInput.setAttribute("aria-invalid", "false");
        }
      }
    });

    emailInput.addEventListener("blur", () => {
      emailInput.value = emailInput.value.trim();
      emailInput.setCustomValidity("");
      if (!emailInput.checkValidity()) {
        emailInput.classList.add("is-invalid");
        emailInput.setAttribute("aria-invalid", "true");
        if (emailInput.validity.valueMissing) {
          emailError.textContent = "Alamat email langganan wajib diisi.";
        } else if (emailInput.validity.typeMismatch) {
          emailError.textContent = "Format email tidak valid (contoh: nama@email.com).";
        }
      } else {
        emailInput.classList.remove("is-invalid");
        emailInput.setAttribute("aria-invalid", "false");
        emailError.textContent = "";
      }
    });
  }

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    emailInput.value = emailInput.value.trim();
    emailInput.setCustomValidity("");

    if (!emailInput.checkValidity()) {
      emailInput.classList.add("is-invalid");
      emailInput.setAttribute("aria-invalid", "true");
      if (emailInput.validity.valueMissing) {
        emailError.textContent = "Alamat email langganan wajib diisi.";
      } else if (emailInput.validity.typeMismatch) {
        emailError.textContent = "Format email tidak valid (contoh: nama@email.com).";
      }

      if (statusBox) {
        statusBox.className = "form-status is-error";
        statusBox.textContent = "Gagal menyimpan: Format email langganan tidak valid.";
      }
      emailInput.focus();
      return;
    }

    emailInput.classList.remove("is-invalid");
    emailInput.setAttribute("aria-invalid", "false");
    emailError.textContent = "";

    const dataPreferensi = {
      email: emailInput.value.trim(),
      kategoriMinat: kategoriSelect ? kategoriSelect.value : "Semua Menu",
      terimaPromo: promoCheckbox ? promoCheckbox.checked : false,
      disimpanPada: new Date().toISOString()
    };

    const berhasil = simpanPreferensiKeStorage(dataPreferensi);

    if (berhasil) {
      if (statusBox) {
        statusBox.className = "form-status is-success";
        statusBox.textContent = "Preferensi Anda berhasil disimpan ke peramban (localStorage)!";
        statusBox.focus();
      }
      renderTampilanPreferensi(dataPreferensi);
    } else {
      if (statusBox) {
        statusBox.className = "form-status is-error";
        statusBox.textContent = "Terjadi gangguan saat menyimpan ke penyimpanan lokal peramban.";
      }
    }
  });

  if (hapusBtn) {
    hapusBtn.addEventListener("click", () => {
      hapusPreferensiDariStorage();
      renderTampilanPreferensi(null);

      if (newsletterForm) newsletterForm.reset();

      if (statusBox) {
        statusBox.className = "form-status is-success";
        statusBox.textContent = "Preferensi Anda telah dihapus dari penyimpanan peramban.";
      }
    });
  }
});
