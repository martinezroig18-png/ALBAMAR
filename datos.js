const productos = [
  {
    nombre: "Aceite",
    presentacion: "900 ml",
    precio: 1300,
    categoria: "Cocina",
    imagen: "aceite.jpg",
  },
  {
    nombre: "Arroz (paquete)",
    presentacion: "1 kg",
    precio: 640,
    categoria: "Granos",
    imagen: "arroz bolsa.jpg",
  },
  {
    nombre: "Arroz (suelto)",
    presentacion: "1 lb",
    precio: 290,
    categoria: "Granos",
    imagen: "arroz suelto.jpg",
  },
  {
    nombre: "Atún",
    presentacion: "1 lata",
    precio: 500,
    categoria: "Plato Fuerte",
    imagen: "atun.jpg",
  },
  {
    nombre: "Azúcar",
    presentacion: "1 kg",
    precio: 800,
    categoria: "Cocina",
    imagen: "azucar.jpg",
  },
  {
    nombre: "Café (Nacional)",
    presentacion: "230 g",
    precio: 900,
    categoria: "Granos",
    imagen: "cafe.jpg",
  },
  {
    nombre: "Café (Importado)",
    presentacion: "250 g",
    precio: 2000,
    categoria: "Granos",
    imagen: "cafe.jpg",
  },
  {
    nombre: "Macarrones",
    presentacion: "500 g",
    precio: 350,
    categoria: "Pastas",
    imagen: "coditos.jpg",
  },
  {
    nombre: "Colcha de limpiar",
    presentacion: "1 unidad",
    precio: 350,
    categoria: "Limpieza",
    imagen: "colcha.jpg",
  },
  {
    nombre: "Detergente Líquido",
    presentacion: "1 litro",
    precio: 600,
    categoria: "Limpieza",
    imagen: "detergente liquido.jpg",
  },
  {
    nombre: "Detergente en polvo",
    presentacion: "1 kg",
    precio: 900,
    categoria: "Limpieza",
    imagen: "detergente pqte.jpg",
  },
  {
    nombre: "Detergente en polvo",
    presentacion: "450 g",
    precio: 500,
    categoria: "Limpieza",
    imagen: "detergente pqte.jpg",
  },
  {
    nombre: "Espaguetis",
    presentacion: "500 g",
    precio: 300,
    categoria: "Pastas",
    imagen: "espagueti.jpg",
  },
  {
    nombre: "Leche condensada (cocinada)",
    presentacion: "1 lata",
    precio: 600,
    categoria: "Meriendas",
    imagen: "fanguito.jpg",
  },
  {
    nombre: "Fideos",
    presentacion: "1 paquete",
    precio: 200,
    categoria: "Pastas",
    imagen: "fideo.jpg",
  },
  {
    nombre: "Frijoles Negros",
    presentacion: "1 kg",
    precio: 800,
    categoria: "Granos",
    imagen: "frijoles negros.jpg",
  },
  {
    nombre: "Gelatina",
    presentacion: "1 paquete",
    precio: 300,
    categoria: "Meriendas",
    imagen: "gelatina.jpg",
  },
  {
    nombre: "Hígado",
    presentacion: "1 kg",
    precio: 850,
    categoria: "Plato Fuerte",
    imagen: "higado.jpg",
  },
  {
    nombre: "Cerveza Hollandia",
    presentacion: "330 ml",
    precio: 260,
    categoria: "Bebidas",
    imagen: "holandia.jpg",
  },
  {
    nombre: "Huevo",
    presentacion: "30 huevos",
    precio: 2800,
    categoria: "Plato Fuerte",
    imagen: "huevo.jpg",
  },
  {
    nombre: "Huevo (suelto)",
    presentacion: "1 huevos",
    precio: 100,
    categoria: "Plato Fuerte",
    imagen: "huevo.jpg",
  },
  {
    nombre: "Jabón de Baño",
    presentacion: "1 unidad",
    precio: 160,
    categoria: "Limpieza",
    imagen: "jabon bano.jpg",
  },
  {
    nombre: "Jabón de Lavar",
    presentacion: "1 unidad",
    precio: 260,
    categoria: "Limpieza",
    imagen: "jabon lavar.jpg",
  },
  {
    nombre: "Jamonada",
    presentacion: "1 kg",
    precio: 1300,
    categoria: "Plato Fuerte",
    imagen: "jamonada.jpg",
  },
  {
    nombre: "Jamonada",
    presentacion: "500 g",
    precio: 700,
    categoria: "Plato Fuerte",
    imagen: "jamonada.jpg",
  },
  {
    nombre: "Jugo de caja",
    presentacion: "200 ml",
    precio: 220,
    categoria: "Bebidas",
    imagen: "jugo caja.jpg",
  },
  {
    nombre: "Jugo de lata",
    presentacion: "330 ml",
    precio: 350,
    categoria: "Bebidas",
    imagen: "jugo lata.jpg",
  },
  {
    nombre: "Cerveza Star Lager",
    presentacion: "330 ml",
    precio: 250,
    categoria: "Bebidas",
    imagen: "lager.jpg",
  },
  {
    nombre: "Leche condensada",
    presentacion: "1 lata",
    precio: 550,
    categoria: "Meriendas",
    imagen: "leche condensada.jpg",
  },
  {
    nombre: "Lomo de Cerdo",
    presentacion: "1 lb",
    precio: 1300,
    categoria: "Plato Fuerte",
    imagen: "lomo.jpg",
  },
  {
    nombre: "Maicena",
    presentacion: "1 lb",
    precio: 600,
    categoria: "Cocina",
    imagen: "maicena.jpg",
  },
  {
    nombre: "Malta Mulata",
    presentacion: "330 ml",
    precio: 330,
    categoria: "Bebidas",
    imagen: "malta.jpg",
  },
  {
    nombre: "Mantequilla",
    presentacion: "250 g",
    precio: 500,
    categoria: "Meriendas",
    imagen: "mantequilla.jpg",
  },
  {
    nombre: "Mayonesa",
    presentacion: "500 g",
    precio: 900,
    categoria: "Meriendas",
    imagen: "mayonesa.jpg",
  },
  {
    nombre: "Molleja de Pollo",
    presentacion: "1 kg",
    precio: 1150,
    categoria: "Plato Fuerte",
    imagen: "molleja.png",
  },
  {
    nombre: "Papel Sanitario (Paquete)",
    presentacion: "1 paquete",
    precio: 600,
    categoria: "Limpieza",
    imagen: "papel.jpg",
  },
  {
    nombre: "Papel Sanitario",
    presentacion: "1 rollo",
    precio: 150,
    categoria: "Limpieza",
    imagen: "papel.jpg",
  },
  {
    nombre: "Cerveza Parranda Grande",
    presentacion: "3 litros",
    precio: 850,
    categoria: "Bebidas",
    imagen: "parranda.jpg",
  },
  {
    nombre: "Cerveza Parranda Pequeña",
    presentacion: "500 ml",
    precio: 280,
    categoria: "Bebidas",
    imagen: "parranda.jpg",
  },
  {
    nombre: "Pasta de Dientes",
    presentacion: "1 tubo",
    precio: 450,
    categoria: "Limpieza",
    imagen: "pasta dientes.jpg",
  },
  {
    nombre: "Pasta de Tomate",
    presentacion: "400 g",
    precio: 420,
    categoria: "Cocina",
    imagen: "pasta tomate.jpg",
  },
  {
    nombre: "Pechuga de Pollo",
    presentacion: "2 kg",
    precio: 4700,
    categoria: "Plato Fuerte",
    imagen: "pechuga.jpg",
  },
  {
    nombre: "Picadillo (paquete)",
    presentacion: "1 paquete",
    precio: 430,
    categoria: "Plato Fuerte",
    imagen: "picadillo.jpg",
  },
  {
    nombre: "Paquete de Pollo",
    presentacion: "1 kg",
    precio: 1200,
    categoria: "Plato Fuerte",
    imagen: "pollo.jpg",
  },
  {
    nombre: "Paquete de Pollo",
    presentacion: "2 kg",
    precio: 2400,
    categoria: "Plato Fuerte",
    imagen: "pollo.jpg",
  },
  {
    nombre: "Refresco de Lata",
    presentacion: "330 ml",
    precio: 260,
    categoria: "Bebidas",
    imagen: "refresco lata.jpg",
  },
  {
    nombre: "Refresco Instantaneo",
    presentacion: "1 paquete",
    precio: 40,
    categoria: "Bebidas",
    imagen: "refresco polvo.jpg",
  },
  {
    nombre: "Refresco de Pomo",
    presentacion: "1.5 litros",
    precio: 800,
    categoria: "Bebidas",
    imagen: "refresco pomo.jpg",
  },
  {
    nombre: "Ron Atrévete",
    presentacion: "200 ml",
    precio: 450,
    categoria: "Bebidas",
    imagen: "ron.jpg",
  },
  {
    nombre: "Sal",
    presentacion: "1 lb",
    precio: 250,
    categoria: "Cocina",
    imagen: "sal.jpg",
  },
  {
    nombre: "Salchicha (paquete grande)",
    presentacion: "3 kg",
    precio: 3800,
    categoria: "Plato Fuerte",
    imagen: "salchicha.jpg",
  },
  {
    nombre: "Salchicha (paquete pequeño)",
    presentacion: "340 g",
    precio: 550,
    categoria: "Plato Fuerte",
    imagen: "salchicha.jpg",
  },
  {
    nombre: "Sazón",
    presentacion: "1 paquete",
    precio: 70,
    categoria: "Cocina",
    imagen: "sazon.jpg",
  },
  {
    nombre: "Shaka",
    presentacion: "250 ml",
    precio: 500,
    categoria: "Bebidas",
    imagen: "shaka.jpg",
  },
  {
    nombre: "Vinagre",
    presentacion: "1 litro",
    precio: 350,
    categoria: "Cocina",
    imagen: "vinagre.jpg",
  },
  {
    nombre: "Vino Seco",
    presentacion: "1 litro",
    precio: 350,
    categoria: "Cocina",
    imagen: "vino seco.png",
  },
];
function renderizarProductos() {
  const contenedor = document.getElementById("productos-container");
  contenedor.innerHTML = "";

  const productosPorCategoria = {};

  productos.forEach((prod) => {
    if (!productosPorCategoria[prod.categoria]) {
      productosPorCategoria[prod.categoria] = [];
    }
    productosPorCategoria[prod.categoria].push(prod);
  });

  const categoriasOrdenadas = Object.keys(productosPorCategoria).sort();

  categoriasOrdenadas.forEach((categoria) => {
    const productosOrdenados = productosPorCategoria[categoria].sort((a, b) =>
      a.nombre.localeCompare(b.nombre),
    );

    const titulo = document.createElement("h3");
    titulo.classList.add("categoria-titulo");
    titulo.textContent = categoria;
    contenedor.appendChild(titulo);

    const grid = document.createElement("div");
    grid.classList.add("productos-grid");

    productosOrdenados.forEach((producto) => {
      const card = document.createElement("div");
      card.classList.add("producto-card");

      card.innerHTML = `
                <div class="card-content">
                    <img src="${producto.imagen}" alt="{producto.nombre}" loading="lazy">
                    
                    <div class="info">
                        <h4>${producto.nombre}</h4>
                        <p class="presentacion">${producto.presentacion}</p>
                        <p class="precio">$${producto.precio.toLocaleString("es-AR")}</p>
                    </div>
                </div>
            `;

      grid.appendChild(card);
    });

    contenedor.appendChild(grid);
  });
}

document.addEventListener("DOMContentLoaded", renderizarProductos);
