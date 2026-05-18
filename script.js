const waxStamp = document.getElementById("waxStamp");
const closedEnvelope = document.getElementById("closedEnvelope");
const openEnvelope = document.getElementById("openEnvelope");
const clickText = document.getElementById("clickText");
const birthdayMessage = document.getElementById("birthdayMessage");

waxStamp.addEventListener("click", function() {
  closedEnvelope.classList.add("hidden");
  waxStamp.classList.add("hidden");
  clickText.classList.add("hidden");

  openEnvelope.classList.remove("hidden");
  birthdayMessage.classList.remove("hidden");
});