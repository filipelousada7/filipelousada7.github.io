const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "imagens/firefox-icon.avif") {
    myImage.setAttribute("src", "imagens/firefox2.png");
  } else {
    myImage.setAttribute("src", "imagens/firefox-icon.avif");
  }
};
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Por favor, digite o seu nome");
  localStorage.setItem("name", myName);
  myHeading.textContent = `Meu primeiro site dedicado ao amor da minha vida, ${myName}`;
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Meu primeiro site dedicado ao amor da minha vida, ${storedName}`;
}
myButton.onclick = () => {
  setUserName();
};