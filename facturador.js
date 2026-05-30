let subtotalGeneral = 0;

function buscarCliente() {
  alert("Cliente encontrado correctamente");
}

function agregarProducto() {

  let producto = document.getElementById("producto").value;
  let cantidad = Number(document.getElementById("cantidad").value);
  let precio = Number(document.getElementById("precio").value);

  if (producto === "" || cantidad <= 0 || precio <= 0) {
    alert("Complete correctamente los datos");
    return;
  }

  let subtotal = cantidad * precio;

  subtotalGeneral += subtotal;

  let tabla = document.getElementById("tablaProductos");

  tabla.innerHTML += `
    <tr>
      <td>${producto}</td>
      <td>${cantidad}</td>
      <td>$${precio.toFixed(2)}</td>
      <td>$${subtotal.toFixed(2)}</td>
      <td>
<button onclick="eliminarProducto(this,${subtotal})">
🗑️
</button>
</td>
    </tr>
  `;

  calcularTotales();

  document.getElementById("producto").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";
}

function calcularTotales() {

  let iva = subtotalGeneral * 0.15;
  let total = subtotalGeneral + iva;

  document.getElementById("subtotal").textContent = subtotalGeneral.toFixed(2);
  document.getElementById("iva").textContent = iva.toFixed(2);
  document.getElementById("total").textContent = total.toFixed(2);
}

function guardarFactura() {
  alert("Factura guardada correctamente");
}

function limpiarFactura() {

  document.getElementById("cedula").value = "";
  document.getElementById("nombre").value = "";
  document.getElementById("direccion").value = "";
  document.getElementById("telefono").value = "";

  document.getElementById("tablaProductos").innerHTML = "";

  subtotalGeneral = 0;

  calcularTotales();
}

let numeroFactura = 1;

function nuevaFactura(){
    
    numeroFactura++;

    document.getElementById("numeroFactura")
    .textContent = numeroFactura.toString().padStart(6,"0");

    limpiarFactura();
}

function eliminarProducto(boton, subtotal){

    subtotalGeneral -= subtotal;

    boton.parentElement.parentElement.remove();

    calcularTotales();
}

let fecha = new Date();

document.getElementById("fechaActual").textContent =
fecha.toLocaleDateString();

const productos = [
    {nombre:"Laptop", precio:700},
    {nombre:"Mouse", precio:15},
    {nombre:"Teclado", precio:25}
];

function cargarPrecio(){

    let nombreProducto =
    document.getElementById("producto").value;

    let encontrado =
    productos.find(p => p.nombre === nombreProducto);

    document.getElementById("precio").value =
    encontrado.precio;
}