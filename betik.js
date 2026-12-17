const kartAlani = document.getElementById("kart-alani");
let kavramlar = [];

function kartlariCiz(liste) {
  if (!kartAlani) return;

  kartAlani.textContent = "";

  if (liste.length === 0) {
    const p = document.createElement("p");
    p.textContent = "Kavram bulunamadı.";
    kartAlani.appendChild(p);
    return;
  }

  for (let i = 0; i < liste.length; i++) {
    const k = liste[i];

    const kart = document.createElement("article");
    kart.className = "kart";

    const h2 = document.createElement("h2");
    h2.textContent = k.terim || k.kavram || "";

    if (k.ingilizce) {
      const span = document.createElement("span");
      span.className = "ingilizce";
      span.textContent = " (" + k.ingilizce + ")";
      h2.appendChild(span);
    }

    const hafta = document.createElement("p");
    hafta.className = "etiket";
    hafta.textContent = "Hafta " + (k.hafta || "");

    const tanim = document.createElement("p");
    tanim.textContent = k.tanim || "";

    const ornek = document.createElement("p");
    ornek.className = "ornek";

    const strong = document.createElement("strong");
    strong.textContent = "Örnek: ";

    const ornekMetin = document.createTextNode(k.ornek || "");

    ornek.appendChild(strong);
    ornek.appendChild(ornekMetin);

    kart.appendChild(h2);
    kart.appendChild(hafta);
    kart.appendChild(tanim);
    kart.appendChild(ornek);

    kartAlani.appendChild(kart);
  }
}

async function kavramlariYukle() {
  if (kartAlani) {
    kartAlani.textContent = "Kavramlar yükleniyor...";
  }

  try {
    const res = await fetch("kavramlar.json");
    if (!res.ok) {
      throw new Error("HTTP " + res.status);
    }

    const veri = await res.json();
    kavramlar = Array.isArray(veri) ? veri : (veri.kavramlar || []);

    kartlariCiz(kavramlar);
  } catch (err) {
    console.log("Hata:", err);
    if (kartAlani) {
      kartAlani.textContent = "Kavramlar yüklenirken hata oluştu.";
    }
  }
}

kavramlariYukle();
