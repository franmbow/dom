document.getElementById("formulario").addEventListener("submit", async (e) => {
    e.preventDefault();
    document.getElementById("titulo").textContent = "De regreso al penal";
    document.getElementById("subtitulo").textContent = "pala, pala, pala ancha";
    document.getElementById("descripcion").textContent = "El penal de Ushuaia, oficialmente llamado Complejo Penitenciario Federal de la Isla de los Estados, es una prisión ubicada en la isla de los Estados, en el extremo sur de Argentina. Fue inaugurado en 1902 y funcionó hasta 1947. Durante su operación, albergó a algunos de los criminales más peligrosos del país, incluyendo asesinos y rebeldes políticos. La prisión era conocida por sus duras condiciones y su aislamiento, lo que dificultaba las fugas. En 1947, el penal fue cerrado y sus prisioneros fueron trasladados a otras instalaciones. Hoy en día, el sitio del antiguo penal es un lugar turístico y un recordatorio histórico de la época en que Ushuaia era conocida como la 'ciudad del fin del mundo'.";
    document.getElementById("imagen").src = "https://i.scdn.co/image/ab67616d0000b273385a18a2ac514e2d283bb108"
    document.getElementById("tema").textContent = "cumbia de colombia";
    document.getElementById("artista").textContent = "de la calle colombia";
});