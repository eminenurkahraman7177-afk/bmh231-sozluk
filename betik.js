let kavramlar = [];
const durum = document.getElementById("durum");

async function kavramlariYukle() {
  if (durum) {
    durum.textContent = "Kavramlar yükleniyor...";
  }

  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    kavramlar = await yanit.json();

    if (durum) {
      durum.textContent = "";
    }

    
  } catch (hata) {
    console.log("Hata oluştu:", hata);
    if (durum) {
      durum.textContent = "Kavramlar yüklenirken bir hata oluştu.";
    }
  }
}

kavramlariYukle();
