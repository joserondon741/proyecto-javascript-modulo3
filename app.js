let historialVentas = [];

const catalogoProductos = [
    { id: 1, nombre: "Laptop", precio: 800000, stock: 5 },
    { id: 2, nombre: "Teclado Mecanico", precio: 60000, stock: 0 },
    { id: 3, nombre: "Mouse Inalambrico", precio: 35000, stock: 12 },
    { id: 4, nombre: "Monitor 4K", precio: 350000, stock: 3 },
    { id: 5, nombre: "Audifonos Gamer", precio: 75000, stock: 8 }
];

function calcularMontoBruto(precioUnitario, cantidad) {
    return precioUnitario * cantidad;
}

function aplicarDescuentoVIP(montoBruto) {
    return montoBruto * 0.10;
}

function calcularImpuesto(montoBruto) {
    return montoBruto * 0.13;
}

function procesarFacturacion(precio, cantidad, esVIP) {
    let bruto = calcularMontoBruto(precio, cantidad);
    let descuento = 0;

    if (esVIP === true) {
        descuento = aplicarDescuentoVIP(bruto);
    }

    let impuesto = calcularImpuesto(bruto);
    let totalNeto = bruto - descuento + impuesto;

    return {
        bruto: bruto,
        descuento: descuento,
        impuesto: impuesto,
        neto: totalNeto
    };
}

function filtrarProductosDisponibles() {
    return catalogoProductos.filter(producto => producto.stock > 0);
}

function realizarVenta() {
    console.log("--- INICIANDO SISTEMA DE VENTAS ---");

    let entradaId = prompt("Ingrese el ID del producto (1 al 5):");
    let idProducto = parseInt(entradaId);

    if (isNaN(idProducto) || idProducto < 1 || idProducto > catalogoProductos.length) {
        console.error("Error critico: El ID ingresado no es valido.");
        return;
    }

    let productoSeleccionado = catalogoProductos[idProducto - 1];

    if (productoSeleccionado.stock === 0) {
        console.warn(`Operacion rechazada: ${productoSeleccionado.nombre} está agotado.`);
        return;
    }

    let entradaCantidad = prompt("Ingrese la cantidad de unidades:");
    let cantidadDeseada = parseInt(entradaCantidad);

    if (isNaN(cantidadDeseada) || cantidadDeseada <= 0) {
        console.error("Error: La cantidad debe ser mayor a cero.");
        return;
    }

    if (cantidadDeseada > productoSeleccionado.stock) {
        console.warn(`Stock insuficiente. Disponibles: ${productoSeleccionado.stock}`);
        return;
    }

    let entradaVIP = prompt("¿El cliente es VIP? (si/no)").toLowerCase();
    let clienteEsVIP = (entradaVIP === "si");

    let costos = procesarFacturacion(productoSeleccionado.precio, cantidadDeseada, clienteEsVIP);

    productoSeleccionado.stock -= cantidadDeseada;

    let registroVenta = {
        producto: productoSeleccionado.nombre,
        cantidad: cantidadDeseada,
        totalPagado: costos.neto
    };
    historialVentas.push(registroVenta);

    console.log("=== COMPROBANTE DE VENTA ===");
    console.log(`Producto: ${registroVenta.producto}`);
    console.log(`Cantidad: ${registroVenta.cantidad}`);
    console.log(`Monto Bruto: $${costos.bruto.toFixed(2)}`);
    console.log(`Descuento Aplicado: -$${costos.descuento.toFixed(2)}`);
    console.log(`Impuestos (13%): +$${costos.impuesto.toFixed(2)}`);
    console.log(`Total Neto de la Venta: $${costos.neto.toFixed(2)}`);
}

function mostrarReporteNegocio() {
    console.log("--- REPORTE DE INVENTARIO DISPONIBLE ---");
    let disponibles = filtrarProductosDisponibles();

    disponibles.forEach(prod => {
        console.log(`Producto: ${prod.nombre} | Stock: ${prod.stock} un. | Precio: $${prod.precio}`);
    });

    console.log("--- HISTORIAL DE VENTAS ---");
    if (historialVentas.length === 0) {
        console.log("No se han registrado transacciones.");
    } else {
        let montos = historialVentas.map(venta => venta.totalPagado);
        let recaudacionTotal = 0;
        
        for (let i = 0; i < montos.length; i++) {
            recaudacionTotal += montos[i];
        }
        
        console.log(`Cantidad de ventas: ${historialVentas.length}`);
        console.log(`Recaudacion total: $${recaudacionTotal.toFixed(2)}`);
    }
}