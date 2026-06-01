const fechaInicio = new Date("2026-05-06T00:00:00");

function actualizarContador() {
    const ahora = new Date();

    let years = ahora.getFullYear() - fechaInicio.getFullYear();
    let months = ahora.getMonth() - fechaInicio.getMonth();
    let days = ahora.getDate() - fechaInicio.getDate();

    if (days < 0) {
        months--;
        const ultimoMes = new Date(
            ahora.getFullYear(),
            ahora.getMonth(),
            0
        );

        days += ultimoMes.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    let diferencia = ahora - fechaInicio;

    let totalSeconds = Math.floor(diferencia / 1000);

    let seconds = totalSeconds % 60;

    let totalMinutes = Math.floor(totalSeconds / 60);
    let minutes = totalMinutes % 60;

    let totalHours = Math.floor(totalMinutes / 60);
    let hours = totalHours % 24;

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

setInterval(actualizarContador, 1000);

actualizarContador();

function crearCorazones() {

    const heart = document.createElement("div");

    heart.classList.add("falling-heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.fontSize =
    (Math.random() * 25 + 25) + "px";

    heart.style.animationDuration =
    (Math.random() * 4 + 4) + "s";

    document.getElementById("hearts-container").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(crearCorazones, 200);