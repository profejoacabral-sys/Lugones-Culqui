// Menu responsive
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if (toggle) {
    toggle.addEventListener("click", () => {
        menu.classList.toggle("active");
    });
}

// Boton con alerta en la pagina de inicio
function alerta() {
    alert("Gracias por visitar nuestra Barbershop!!");
}

// Validacion simple del formulario en contacto.html
const form = document.querySelector("form");
if (form) {
    form.addEventListener ("submit" , (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').Value;
        if (!email) {
            alert("por favor, ingrese un email valido");
            return;
        }
        alert("mensaje enviado correctamente (simulado)");
        form.reset();
    });
    
}