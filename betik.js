function ornekAlaniEkle(kart, kavram) {
  const en = document.documentElement.lang === "en";
  const ornekMetni = en ? (kavram.ornek_en || kavram.ornek || "") : (kavram.ornek || "");

  const ornekDiv = document.createElement("div");
  ornekDiv.className = "ornek-kutu gizli";
  ornekDiv.textContent = (en ? "Example: " : "Örnek: ") + ornekMetni;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ornek-ac-btn";
  btn.textContent = en ? "Show example" : "Örneği göster";

  btn.addEventListener("click", () => {
    const kapali = ornekDiv.classList.toggle("gizli");
    const suAnEn = document.documentElement.lang === "en";
    btn.textContent = suAnEn
      ? (kapali ? "Show example" : "Hide example")
      : (kapali ? "Örneği göster" : "Örneği gizle");
  });

  kart.append(btn, ornekDiv);
}

function ornekButonlariniYenile() {
  const en = document.documentElement.lang === "en";
  document.querySelectorAll(".kart").forEach((kart) => {
    const btn = kart.querySelector(".ornek-ac-btn");
    const ornekDiv = kart.querySelector(".ornek-kutu");
    if (!btn || !ornekDiv) return;

    const kapali = ornekDiv.classList.contains("gizli");
    btn.textContent = en
      ? (kapali ? "Show example" : "Hide example")
      : (kapali ? "Örneği göster" : "Örneği gizle");
  });
}
