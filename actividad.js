// Datos de la factura
const factura = {
  cliente: "Juan Pérez",
  numeroFactura: "FAC-0042",
  items: [
    { descripcion: "Monitor''", cantidad: 1, precioUnitario: 600000 },
    { descripcion: "Mouse", cantidad: 2, precioUnitario: 45000 },
    { descripcion: "Cable HDMI", cantidad: 3, precioUnitario: 15000 }
  ]
};

// sistemas de factura .map
const detalleItems = factura.items.map(item => {
  const subtotal = item.cantidad * item.precioUnitario;
  return `- ${item.descripcion} x${item.cantidad}: $${subtotal}`;
}).join('\n'); 

const granTotal = factura.items.reduce((acc, item) => acc + (item.cantidad * item.precioUnitario), 0);

const reporteFactura = `
Factura de venta
Factura Nro: ${factura.numeroFactura}
Cliente:     ${factura.cliente}
Detalle de Productos:
${detalleItems}
TOTAL A PAGAR: $${granTotal}
`;
// Resultado en Consola
console.log(reporteFactura);
