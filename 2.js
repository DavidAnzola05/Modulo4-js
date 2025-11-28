const productos = [
  { nombre: "Laptop", precio: 1800, categoria: "tecnologia" },
  { nombre: "Zapatos", precio: 120, categoria: "ropa" },
  { nombre: "Escritorio", precio: 300, categoria: "hogar" },
  { nombre: "Celular", precio: 1500, categoria: "tecnologia" }
];

const nombres = productos.map(p => p.nombre);
console.log("Nombres:", nombres);

const tecnologia = productos.filter(p => p.categoria === "tecnologia");
console.log("Tecnología:", tecnologia);

const total = productos.reduce((s, p) => s + p.precio, 0);
console.log("Precio total:", total);

const ordenados = [...productos].sort((a, b) => a.precio - b.precio);
console.log("Ordenados:", ordenados);

const nuevos = [...productos, { nombre: "Monitor", precio: 400, categoria: "tecnologia" }];
console.log("Agregado:", nuevos);
