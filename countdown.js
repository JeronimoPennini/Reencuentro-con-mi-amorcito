
const targetDate = new Date("2026-08-29T00:00:00");


function updateCountdown() {

  const now = new Date();

  const difference = targetDate - now;


  if (difference <= 0) {

    document.getElementById("countdown").style.display = "none";

    document.getElementById("love-message").textContent =
      "❤️ ¡Llegó el día de reencontrarnos! ❤️";

    return;
  }


  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );


  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );


  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );


  const seconds = Math.floor(
    (difference / 1000) % 60
  );


  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}


updateCountdown();

setInterval(updateCountdown, 1000);



const messages = [

  "Tengo muchas ganas de volver a verte ❤️",

  "Cada día que pasa falta un poquito menos para abrazarte.",

  "Hay alguien que está contando los días para reencontrarse con vos...",

  "Te extraño un poquito más de lo que debería 🥺",

  "Guardame un abrazo para cuando nos veamos.",

  "No veo la hora de tenerte cerquita otra vez.",

  "Mientras tanto, te llevo conmigo todos los días. ❤️",

  "Nuestro próximo abrazo ya tiene fecha. 💕",

  "Un día menos para verte. Un día menos para abrazarte.",

  "Qué lindo saber que cada segundo nos acerca.",

  "Te espero con muchas ganas y un montón de amor.",

  "Ya falta poquito, amorcito. 💗"

];


let messageIndex = 0;


document.getElementById("love-button")
  .addEventListener("click", function() {

    messageIndex++;

    if (messageIndex >= messages.length) {
      messageIndex = 0;
    }

    document.getElementById("love-message")
      .textContent = messages[messageIndex];

  });