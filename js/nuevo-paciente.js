document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-nuevo-paciente');
    const selectObraSocial = document.getElementById('obra-social');
    const mensajeEstado = document.getElementById('mensaje-estado');

    // Cargar obras sociales al inicio
    cargarObrasSociales();

    // Manejar envío del formulario
    form.addEventListener('submit', manejarEnvioFormulario);

    async function cargarObrasSociales() {
        try {
            const response = await fetch('http://localhost:5000/api/obrasocial');
            
            if (!response.ok) {
                throw new Error('Error al cargar obras sociales');
            }

            const obrasSociales = await response.json();
            
            // Limpiar select y agregar opciones
            selectObraSocial.innerHTML = '<option value="">Seleccione una obra social...</option>';
            
            obrasSociales.forEach(obraSocial => {
                const option = document.createElement('option');
                option.value = obraSocial.obraSocialId;
                option.textContent = obraSocial.nombre;
                selectObraSocial.appendChild(option);
            });

        } catch (error) {
            mostrarMensaje('Error al cargar las obras sociales', 'error');
        }
    }

    async function manejarEnvioFormulario(event) {
        event.preventDefault();
        // "apellidos": "Pérez",
        // "nombres": "Juan",
        // "dni": 12345678,
        // "fechaDeNacimiento": "1990-01-01T00:00:00",
        // "sexo": "M",
        // "obraSocial": {
        //     "obraSocialId": 1,
        //     "nombre": "Particular"
        // },
        // "credencial": "",
        const formData = new FormData(form);
        const pacienteData = {
            nombres: formData.get('nombres').trim(),
            apellidos: formData.get('apellidos').trim(),
            dni: parseInt(formData.get('dni')),
            fechaDeNacimiento: formData.get('fechaDeNacimiento'),
            sexo: formData.get('sexo'),
            obraSocialId: parseInt(formData.get('obraSocialId')),
            credencial: formData.get('credencial')?.trim() || ""
        };

        if (!validarDatos(pacienteData)) {
            return;
        }

        try {
            const submitButton = form.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.textContent = 'Guardando...';

            const response = await fetch('http://localhost:5000/api/paciente', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pacienteData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error al crear paciente');
            }

            const pacienteCreado = await response.json();
            
            mostrarMensaje(`Paciente ${pacienteCreado.nombres} ${pacienteCreado.apellidos} agregado exitosamente`, 'exito');
            
            form.reset();
        } catch (error) {
            mostrarMensaje(error.message || 'Error al agregar el paciente', 'error');
        } finally {
            // Rehabilitar botón
            const submitButton = form.querySelector('button[type="submit"]');
            submitButton.disabled = false;
            submitButton.textContent = 'Agregar Paciente';
        }
    }

    function validarDatos(datos) {
        if (!datos.nombres || !datos.apellidos || !datos.dni || !datos.fechaDeNacimiento || !datos.sexo || !datos.obraSocialId) {
            mostrarMensaje('Por favor, complete todos los campos obligatorios', 'error');
            return false;
        }

        if (datos.dni < 1000000 || datos.dni > 99999999) {
            mostrarMensaje('El DNI debe tener entre 7 y 8 dígitos', 'error');
            return false;
        }

        if (!['M', 'F'].includes(datos.sexo)) {
            mostrarMensaje('Por favor, seleccione un sexo válido', 'error');
            return false;
        }

        const fechaNacimiento = new Date(datos.fechaDeNacimiento);
        const hoy = new Date();
        if (fechaNacimiento >= hoy) {
            mostrarMensaje('La fecha de nacimiento debe ser anterior a hoy', 'error');
            return false;
        }

        return true;
    }

    function mostrarMensaje(mensaje, tipo) {
        mensajeEstado.innerHTML = `
        <div class="mensaje mensaje-${tipo}">
            ${mensaje}
        </div>`;
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});F