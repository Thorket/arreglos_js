const renderPropiedades = (propiedades, containerId, maxItems = null) => {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Contenedor con id "${containerId}" no encontrado.`);
    return;
  }

  container.innerHTML = "";

  const itemsAMostrar = maxItems ? propiedades.slice(0, maxItems) : propiedades;

  if (itemsAMostrar.length === 0) {
    container.innerHTML = "<p>No hay propiedades para mostrar.</p>";
    return;
  }

  itemsAMostrar.forEach((prop) => {
    let smokeInfo;
    if (prop.smoke === true) {
      smokeInfo = `
        <p class="text-success">
          <i class="fas fa-smoking"></i> Permitido fumar
        </p>`;
    } else {
      smokeInfo = `
        <p class="text-danger">
          <i class="fas fa-smoking-ban"></i> No se permite fumar
        </p>`;
    }

    let petsInfo;
    if (prop.pets === true) {
      petsInfo = `
        <p class="text-success">
          <i class="fas fa-paw"></i> Mascotas permitidas
        </p>`;
    } else {
      petsInfo = `
        <p class="text-danger">
          <i class="fas fa-ban"></i> No se permiten mascotas
        </p>`;
    }

    const cardHtml = `
      <div class="col-md-4 mb-4">
        <div class="card">
          <img
            src="${prop.src}"
            class="card-img-top"
            alt="Imagen de ${prop.nombre}"
          />
          <div class="card-body">
            <h5 class="card-title">${prop.nombre}</h5>
            <p class="card-text">${prop.descripcion}</p>
            <p>
              <i class="fas fa-map-marker-alt"></i> ${prop.ubicacion}
            </p>
            <p>
              <i class="fas fa-bed"></i> ${prop.habitaciones} Habitaciones |
              <i class="fas fa-bath"></i> ${prop.banos} Baños
            </p>
            <p><i class="fas fa-dollar-sign"></i> ${prop.costo}</p>
            ${smokeInfo}
            ${petsInfo}
          </div>
        </div>
      </div>`;

    container.innerHTML += cardHtml;
  });
};

document.addEventListener("DOMContentLoaded", () => {
  const ventaIndexContainer = document.getElementById("ventaIndex");
  const alquilerIndexContainer = document.getElementById("alquilerIndex");
  const ventaPageContainer = document.getElementById("ventaPage");
  const alquilerPageContainer = document.getElementById("alquilerPage");

  if (ventaIndexContainer && alquilerIndexContainer) {
    renderPropiedades(propiedades_venta, "ventaIndex", 3);

    renderPropiedades(propiedades_alquiler, "alquilerIndex", 3);
  }

  if (ventaPageContainer) {
    renderPropiedades(propiedades_venta, "ventaPage");
  }

  if (alquilerPageContainer) {
    renderPropiedades(propiedades_alquiler, "alquilerPage");
  }
});
