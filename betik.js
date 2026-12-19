const kartAlani = document.getElementById("kart-alani");
const aramaKutusu = document.getElementById("arama-kutusu");
const sonucSayaci = document.getElementById("sonuc-sayaci");
const bosMesaj = document.getElementById("bos-mesaj");
const haftaButonlari = document.querySelectorAll("[data-hafta]");

let kavramlar = [];
let seciliHafta = "tum";

function trKucult(metin) {
  return String(metin || "").toLocaleLowerCase("tr");
}

function sayaciGuncelle(adet) {
  if (sonucSayaci) {
    sonucSayaci.textContent = adet + " kavram gösteriliyor";
  }
}

function aktifButonuGuncelle() {
  for (let i = 0; i < haftaButonlari.length; i++) {
    const btn = haftaButonlari[i];
    const aktifMi = btn.dataset.hafta === seciliHafta;
    btn.classList.toggle("secili", aktifMi);
    btn.setAttribute("aria-pressed", aktifMi ? "true" : "false");
  }
}

function kartlariCiz(liste) {
  if (!kartAlani) {
    return;
  }

  kartAlani.textContent = "";

  if (!liste || liste.length === 0) {
    if (bosMesaj) {
      bosMesaj.textContent = "Aramanıza uygun kavram yok.";
      bosMesaj.hidden = false;
    } else {
      const bosP = document.createElement("p");
      bosP.textContent = "Aramanıza uygun kavram yok.";
      kartAlani.appendChild(bosP);
    }
    sayaciGuncelle(0);
    return;
  }

  if (bosMesaj) {
    bosMesaj.hidden = true;
  }
  sayaciGuncelle(liste.length);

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

function filtrele() {
  const aranan = trKucult(aramaKutusu ? aramaKutusu.value.trim() : "");

  const eslesenler = kavramlar.filter((kavram) => {
    const haftaUygunMu =
      seciliHafta === "tum" || String(kavram.hafta) === seciliHafta;

    if (!haftaUygunMu) {
      return false;
    }

    if (!aranan) {
      return true;
    }

    const terim = trKucult(kavram.terim || kavram.kavram || "");
    const tanim = trKucult(kavram.tanim || "");
    return terim.includes(aranan) || tanim.includes(aranan);
  });

  kartlariCiz(eslesenler);
}

async function kavramlariYukle() {
  if (kartAlani) {
    kartAlani.textContent = "Kavramlar yükleniyor...";
  }
  if (bosMesaj) {
    bosMesaj.hidden = true;
  }
  aktifButonuGuncelle();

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

    filtrele();
  } catch (hata) {
    console.log("Hata oluştu:", hata);
    if (kartAlani) {
      kartAlani.textContent = "Kavramlar yüklenemedi.";
    }
    sayaciGuncelle(0);
  }
}

for (let i = 0; i < haftaButonlari.length; i++) {
  haftaButonlari[i].addEventListener("click", () => {
    seciliHafta = haftaButonlari[i].dataset.hafta;
    aktifButonuGuncelle();
    filtrele();
  });
}

if (aramaKutusu) {
  aramaKutusu.addEventListener("input", filtrele);
}

kavramlariYukle();
