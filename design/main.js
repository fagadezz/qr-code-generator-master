const input = document.querySelector("#input");
const btn = document.querySelector("#btn");
const result = document.querySelector("#result");
const card = document.querySelector("#card");
const btn2 = document.querySelector("#card2")

btn.addEventListener("click", () => {

  result.innerHTML = "";


  const value = input.value.trim();
  if (!value) return alert("Veuillez écrire quelque chose !");

  const text = document.createElement("p");
  text.textContent = value;
  text.style.fontWeight = "bold";
  text.className="p"

  const img = document.createElement("img");
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(value)}`;
  img.alt = "QR Code";
  img.className = "ma-classe"; 

  const wrapper = document.createElement("div");
  wrapper.className = "qr-wrapper"; // conteneur (fond extérieur)
  wrapper.appendChild(img);
  result.appendChild(text);
  result.appendChild(wrapper);
  input.style.display = "none";
  btn.style.display = "none";
  card.style.display = "block";
  btn2.style.display = "block";
});
