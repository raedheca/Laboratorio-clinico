// Este evento espera a que todo el contenido HTML de la página se cargue antes de ejecutar el código.
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionamos el elemento del mensaje por su ID para poder modificarlo después.
    const mensajeBienvenida = document.getElementById('mensaje-bienvenida');

    // Usamos fetch para hacer la solicitud GET a la dirección completa del backend.
    fetch('http://localhost:5000/api/usuario')
        .then(response => {
            // Si la respuesta del servidor no es exitosa, lanzamos un error.
            if (!response.ok) {
                throw new Error('La respuesta de la red no fue exitosa.');
            }
            // Convertimos la respuesta que viene en formato JSON a un objeto de JavaScript.
            return response.json();
        })
        .then(data => {
            // La API devuelve una lista con un único usuario.
            const usuario = data[0]; 
            
            // Actualizamos el texto.
            mensajeBienvenida.textContent = `¡Bienvenido, ${usuario.email}!`;
        })
        .catch(error => {
            // Si ocurre cualquier error en lo mostramos en la consola.
            console.error('Hubo un problema con la operación de fetch:', error);
            
            // Mensaje de error para el usuario.
            mensajeBienvenida.textContent = 'Error al cargar los datos del usuario.';
        });
});