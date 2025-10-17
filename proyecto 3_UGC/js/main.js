// PRODUCTOS
const productos = [
    //abrigos
    {
        id: "abrigo-01",
        titulo: "abrigo-01",
        imagen: "./img/abrigos/01.jpg",
        categoria: {
            nombre: "abrigos",
            id: "abrigos"
        },
        precio: 255
    },
    {
        id: "abrigo-02",
        titulo: "abrigo-02",
        imagen: "./img/abrigos/02.jpg",
        categoria: {
            nombre: "abrigos",
            id: "abrigos"
        },
        precio: 255
    },
    {
        id: "abrigo-03",
        titulo: "abrigo-03",
        imagen: "./img/abrigos/03.jpg",
        categoria: {
            nombre: "abrigos",
            id: "abrigos"
        },
        precio: 255
    },
    {
        id: "abrigo-04",
        titulo: "abrigo-04",
        imagen: "./img/abrigos/04.jpg",
        categoria: {
            nombre: "abrigos",
            id: "abrigos"
        },
        precio: 255
    },
    {
        id: "abrigo-05",
        titulo: "abrigo-05",
        imagen: "./img/abrigos/05.jpg",
        categoria: {
            nombre: "abrigos",
            id: "abrigos"
        },
        precio: 255
    },
    //camisetas
    {
        id: "camiseta-01",
        titulo: "camiseta-01",
        imagen: "./img/camisetas/01.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    {
        id: "camiseta-02",
        titulo: "camiseta-02",
        imagen: "./img/camisetas/02.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    {
        id: "camiseta-03",
        titulo: "camiseta-03",
        imagen: "./img/camisetas/03.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    {
        id: "camiseta-04",
        titulo: "camiseta-04",
        imagen: "./img/camisetas/04.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    {
        id: "camiseta-05",
        titulo: "camiseta-05",
        imagen: "./img/camisetas/05.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    {
        id: "camiseta-06",
        titulo: "camiseta-06",
        imagen: "./img/camisetas/06.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    {
        id: "camiseta-07",
        titulo: "camiseta-07",
        imagen: "./img/camisetas/07.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    {
        id: "camiseta-08",
        titulo: "camiseta-08",
        imagen: "./img/camisetas/08.jpg",
        categoria: {
            nombre: "camisetas",
            id: "camisetas"
        },
        precio: 255
    },
    //pantalones
    {
        id: "pantalon-01",
        titulo: "pantalon-01",
        imagen: "./img/pantalones/01.jpg",
        categoria: {
            nombre: "pantalones",
            id: "pantalones"
        },
        precio: 255
    },
    {
        id: "pantalon-02",
        titulo: "pantalon-02",
        imagen: "./img/pantalones/02.jpg",
        categoria: {
            nombre: "pantalones",
            id: "pantalones"
        },
        precio: 255
    },
    {
        id: "pantalon-03",
        titulo: "pantalon-03",
        imagen: "./img/pantalones/03.jpg",
        categoria: {
            nombre: "pantalones",
            id: "pantalones"
        },
        precio: 255
    },
    {
        id: "pantalon-04",
        titulo: "pantalon-04",
        imagen: "./img/pantalones/04.jpg",
        categoria: {
            nombre: "pantalones",
            id: "pantalones"
        },
        precio: 255
    },
    {
        id: "pantalon-05",
        titulo: "pantalon-05",
        imagen: "./img/pantalones/05.jpg",
        categoria: {
            nombre: "pantalones",
            id: "pantalones"
        },
        precio: 255
    },
];


const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito")


function cargarproductos(productosElegidos) {

    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(productos => {

        const div =document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
        <img class="producto-imagen" src="${productos.imagen}" alt="${productos.titulo}">
        <div class="producto-detalles">
            <h3 class="producto-titulo">${productos.titulo}</h3>
            <p class="producto-precio">$${productos.precio}</p>
            <button class="producto-agregar" id="${productos.id}">agregar</button>
        </div>
        `;

        contenedorProductos.append(div);
    })

    ActualizarBotonesAgregar();
}

cargarproductos(productos);

botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {

        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active"); 

        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerHTML = productoCategoria.categoria.nombre;
            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarproductos(productosBoton);
        } else {
            tituloPrincipal.innerHTML = "todos los productos";
            cargarproductos(productos);
        }

    })
});

function ActualizarBotonesAgregar() {
    botonAgregar = document.querySelectorAll(".producto-agregar");

    botonAgregar.forEach(boton => {
        boton.addEventListener("click", AgregarAlCarrito);
    });
}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if(productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}

function AgregarAlCarrito(e) {
    const idboton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idboton);

    if(productosEnCarrito.some(producto => producto.id === idboton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idboton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }

    actualizarNumerito();
    
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let NuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = NuevoNumerito;
}