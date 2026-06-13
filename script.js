function mostrarProductos(){

    let contenedor = document.getElementById("productos");

    contenedor.innerHTML = `
    <div class="producto">
        <img src="./imagenes/cucharita.png" alt="Cucharitas">
        <h3>Cucharitas de Mango</h3>
        
    </div>

    <div class="producto">
        <img src="./imagenes/trufas.png" alt="Trufas">
        <h3>Trufas de Mango</h3>
        
    </div>

    <div class="producto">
        <img src="./imagenes/chile.png" alt="Chile para escarchar">
        <h3>Chile para escarchar</h3>
        
    </div>

    <div class="producto">
        <img src="./imagenes/mermelada.png" alt="Mermelada de mango">
        <h3>Mermelada de Mango</h3>
        
    </div>
    `;
}
