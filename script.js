// script.js - Funcionalidad interactiva para Sheyla's Flores & Detalles

document.addEventListener("DOMContentLoaded", () => {
    console.log("Script de Sheyla's cargado exitosamente ✨");

    // 1. Manejo y Validación Dinámica del Formulario de Contacto
    const formulario = document.querySelector(".formulario");
    if (formulario) {
        formulario.addEventListener("submit", (e) => {
            e.preventDefault(); // Detiene el envío síncrono clásico
            
            const nombre = formulario.querySelector('input[type="text"]').value.trim();
            const correo = formulario.querySelector('input[type="email"]').value.trim();
            const mensaje = formulario.querySelector('textarea').value.trim();

            if (nombre && correo && mensaje) {
                // Alerta nativa que procesa dinámicamente los datos introducidos
                alert(`¡Muchas gracias, ${nombre}! Tu mensaje sobre el diseño personalizado ha sido simulado con éxito. Nos pondremos en contacto contigo a través de tu correo: ${correo}.`);
                formulario.reset(); // Limpia los campos del formulario
            } else {
                alert("Por favor, rellena todos los campos requeridos antes de enviar.");
            }
        });
    }

    // 2. Efecto visual dinámico en bordes al pasar el cursor (Tarjetas y Servicios)
    const elementosInteractivos = document.querySelectorAll(".tarjeta, .servicio-card");
    elementosInteractivos.forEach(elemento => {
        elemento.addEventListener("mouseenter", () => {
            elemento.style.borderColor = "var(--celeste)";
            elemento.style.boxShadow = "0 8px 16px rgba(135, 206, 235, 0.2)";
        });
        elemento.addEventListener("mouseleave", () => {
            elemento.style.borderColor = "#ddd";
            elemento.style.boxShadow = "none";
        });
    });
});