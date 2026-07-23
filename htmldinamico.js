// HTML dinámico
const tarjetaProductoHTML = `
  <div class="card" id="prod-${producto.id}">
    <h2>${producto.nombre}</h2>
    <p>Precio: <strong>$${producto.precio}</strong></p>
  </div>
`;
console.log(tarjetaProductoHTML);