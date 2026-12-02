// Toggles the LED on the home page (does nothing on other pages)
var led = document.getElementById("led");
var ledText = document.getElementById("ledtext");

if (led && ledText) {
  led.addEventListener("click", function () {
    var on = led.classList.toggle("on");
    led.setAttribute("aria-pressed", on);
    ledText.textContent = on
      ? "It’s on. Most of my projects start like this."
      : "Press the LED to power it up.";
  });
}
