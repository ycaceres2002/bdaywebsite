const waxStamp = document.getElementById("waxStamp");
const closedEnvelope = document.getElementById("closedEnvelope");
const openEnvelope = document.getElementById("openEnvelope");

waxStamp.addEventListener("click", function() {
  closedEnvelope.classList.add("hidden");
  waxStamp.classList.add("hidden");

  openEnvelope.classList.remove("hidden");
});