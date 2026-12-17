const kartAlani = document.getElementById("kart-alani");
let kavramlar = [];

function kartlariCiz(liste) {
  if (!kartAlani) {
    return;
  }

  kartAlani.textContent = "";

  if (!liste || liste.length === 0) {
    const bosP = document.createElement("p");
    bosP.textContent = "Gösterilecek kavram yok.";
    kartAlani.appendChild(bosP);
    return;
  }

  for (let i = 0; i < liste.length; i++) {
    const kavram = liste[i];

    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim || kavram.kavram || "";

    if (kavram.ingilizce) {
      const ing = document.createElement("span");
      ing.className = "ingilizce";
      ing.textContent = " (" + kavram.ingilizce + ")";
      baslik.appendChild(ing);
    }

    const hafta = document.createElement("p");
    hafta.className = "etiket";
    hafta.textContent = "Hafta " + (kavram.hafta || "");

    const tanim = document.createElement("p");
    tanim.textContent = kavram.tanim || "";

    const ornek = document.createElement("p");
    ornek.className = "ornek";

    const ornekBaslik = document.createElement("strong");
    ornekBaslik.textContent = "Örnek: ";

    const ornekMetin = document.createTextNode(kavram.ornek || "");

    ornek.appendChild(ornekBaslik);
    ornek.appendChild(ornekMetin);

    kart.appendChild(baslik);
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
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    const veri = await yanit.json();
    if (Array.isArray(veri)) {
      kavramlar = veri;
    } else if (veri && Array.isArray(veri.kavramlar)) {
      kavramlar = veri.kavramlar;
    } else {
      kavramlar = [];
    }

    kartlariCiz(kavramlar);
  } catch (hata) {
    console.log("Hata oluştu:", hata);
    if (kartAlani) {
      kartAlani.textContent = "Kavramlar yüklenemedi.";
    }
  }
}

kavramlariYukle();
