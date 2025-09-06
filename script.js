function updateCard() {
  document.getElementById("playerName").textContent = document.getElementById("nameInput").value.toUpperCase();
  document.getElementById("position").textContent = document.getElementById("positionInput").value.toUpperCase();

  document.getElementById("pac").textContent = document.getElementById("pacInput").value;
  document.getElementById("sho").textContent = document.getElementById("shoInput").value;
  document.getElementById("pas").textContent = document.getElementById("pasInput").value;
  document.getElementById("dri").textContent = document.getElementById("driInput").value;
  document.getElementById("def").textContent = document.getElementById("defInput").value;
  document.getElementById("phy").textContent = document.getElementById("phyInput").value;

  calculateOverall();
}

function uploadPlayerImage(event) {
  const reader = new FileReader();
  reader.onload = function() {
    document.getElementById("uploadedPlayer").src = reader.result;
  }
  reader.readAsDataURL(event.target.files[0]);
}

function updateCardType() {
  const type = document.getElementById("cardType").value;
  const card = document.getElementById("card");
  const footer = document.getElementById("footer");

  if (type === "gold") {
    card.style.background = "linear-gradient(135deg, #FFD700, #FFA500, #FF8C00)";
    footer.style.background = "linear-gradient(135deg, #FFD700, #FFA500, #FF8C00)";
  } else if (type === "silver") {
    card.style.background = "linear-gradient(135deg, #C0C0C0, #A9A9A9, #808080)";
    footer.style.background = "linear-gradient(135deg, #C0C0C0, #A9A9A9, #808080)";
  } else if (type === "bronze") {
    card.style.background = "linear-gradient(135deg, #CD7F32, #A0522D, #8B4513)";
    footer.style.background = "linear-gradient(135deg, #CD7F32, #A0522D, #8B4513)";
  } else if (type === "special") {
    card.style.background = "linear-gradient(135deg, #9400D3, #4B0082, #000000)";
    footer.style.background = "linear-gradient(135deg, #9400D3, #4B0082, #000000)";
  }
}

function calculateOverall() {
  const pac = parseInt(document.getElementById("pacInput").value);
  const sho = parseInt(document.getElementById("shoInput").value);
  const pas = parseInt(document.getElementById("pasInput").value);
  const dri = parseInt(document.getElementById("driInput").value);
  const def = parseInt(document.getElementById("defInput").value);
  const phy = parseInt(document.getElementById("phyInput").value);
  const pos = document.getElementById("positionInput").value.toUpperCase();

  let weightAttack = 0.4, weightMid = 0.3, weightDef = 0.3;

  if (["ST", "LW", "RW", "CAM"].includes(pos)) {
    weightAttack = 0.7; weightMid = 0.2; weightDef = 0.1;
  } else if (["RM", "CM", "LM", "CDM"].includes(pos)) {
    weightAttack = 0.4; weightMid = 0.4; weightDef = 0.2;
  } else if (["CB", "LB", "RB"].includes(pos)) {
    weightAttack = 0.1; weightMid = 0.2; weightDef = 0.7;
  }

  const overall = Math.round(
    ((pac + sho + dri) / 3) * weightAttack +
    (pas * weightMid) +
    ((def + phy) / 2) * weightDef
  );

  document.getElementById("rating").textContent = overall;
}

function downloadCard() {
  const card = document.getElementById("card");
  html2canvas(card).then(canvas => {
    const link = document.createElement("a");
    link.download = "fifa-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}

// Initial call
updateCardType();
calculateOverall();
updateCard();

// Event listeners  for real-time updates
document.getElementById("nameInput").addEventListener("input", updateCard);
document.getElementById("positionInput").addEventListener("input", updateCard);
document.getElementById("pacInput").addEventListener("input", updateCard);
document.getElementById("shoInput").addEventListener("input", updateCard);
document.getElementById("pasInput").addEventListener("input", updateCard);
document.getElementById("driInput").addEventListener("input", updateCard);
document.getElementById("defInput").addEventListener("input", updateCard);
document.getElementById("phyInput").addEventListener("input", updateCard);                      