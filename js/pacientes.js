document.addEventListener("DOMContentLoaded", () => {
  const pacientesLista = document.getElementById("pacientes-lista");

  cargarDatos();
  let pacientes = [];
  async function cargarDatos() {
    try {
      const responsePacientes = await fetch(
        "http://localhost:5000/api/paciente"
      );

      if (!responsePacientes.ok) {
        throw new Error("Error al cargar los datos");
      }

      pacientes = await responsePacientes.json();
      mostrarPacientes();
    } catch (error) {
      mostrarError("Error al cargar los datos de pacientes");
    }
  }

  function mostrarPacientes() {
    if (pacientes.length === 0) {
      pacientesLista.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <p>No hay pacientes registrados en el grupo familiar.</p>
            <a href="nuevo-paciente.html" class="btn">Agregar Primer Paciente</a>
        </div>`;
      return;
    }

    const pacientesHTML = pacientes
      .map((paciente) => {
        const esTitular = paciente.esUsuario;

        return `
                <div class="paciente-card">
                    <div class="paciente-header">
                        <h3 class="paciente-nombre">${paciente.nombres} ${
          paciente.apellidos
        }</h3>
                        ${
                          esTitular
                            ? '<span class="titular-badge">Titular</span>'
                            : ""
                        }
                    </div>
                    
                    <div class="paciente-info">
                        <div class="info-item">
                            <span class="info-label">DNI:</span>
                            <span class="info-value">${paciente.dni}</span>
                        </div>
                        
                        <div class="info-item">
                            <span class="info-label">Fecha de Nacimiento:</span>
                            <span class="info-value">${formatearFecha(
                              paciente.fechaDeNacimiento
                            )}</span>
                        </div>
                        
                        <div class="info-item">
                            <span class="info-label">Sexo:</span>
                            <span class="info-value">${
                              paciente.sexo === "M"
                                ? "Masculino"
                                : paciente.sexo === "F"
                                ? "Femenino"
                                : "No especificado"
                            }</span>
                        </div>
                        
                        <div class="info-item">
                            <span class="info-label">Obra Social:</span>
                            <span class="info-value">${
                              paciente.obraSocial
                                ? paciente.obraSocial.nombre
                                : "No especificada"
                            }</span>
                        </div>
                        
                        <div class="info-item">
                            <span class="info-label">Credencial:</span>
                            <span class="info-value">${
                              paciente.credencial || "No especificado"
                            }</span>
                        </div>
                    </div>
                </div>`;
      })
      .join("");

    pacientesLista.innerHTML = pacientesHTML;
  }

  function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString("es-AR");
  }

  function mostrarError(mensaje) {
    pacientesLista.innerHTML = `
        <div class="mensaje mensaje-error">
            ${mensaje}
        </div>`;
  }
});
