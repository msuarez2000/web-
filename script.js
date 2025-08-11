
document.addEventListener("DOMContentLoaded", function(){
    const newsContainer = document.getElementById("news-container");

    fetch("news.json")
        .then(response => response.json())
        .then(data => {
            if(data.length === 0){
                newsContainer.innerHTML = "<p>No hay noticias disponibles.</p>";
            } else {
                data.forEach(noticia => {
                    const div = document.createElement("div");
                    div.classList.add("alert", "alert-info");
                    div.textContent = `${noticia.titulo} - ${noticia.fecha}`;
                    newsContainer.appendChild(div);
                });
            }
        })
        .catch(() => {
            newsContainer.innerHTML = "<p>Error al cargar noticias.</p>";
        });

    const form = document.getElementById("contact-form");
    form.addEventListener("submit", function(e){
        e.preventDefault();
        let isValid = true;

        form.querySelectorAll("input, textarea").forEach(field => {
            if (!field.checkValidity()) {
                field.classList.add("is-invalid");
                isValid = false;
            } else {
                field.classList.remove("is-invalid");
            }
        });

        if(isValid){
            alert("Mensaje enviado correctamente!");
            form.reset();
        }
    });
});
