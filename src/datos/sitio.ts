export interface Sitio {
  nombre: string; // nombre de la marca: pestaña del celular y Open Graph
  titulo: string;
  descripcion: string;
  autor: string;
  correo: string;
}

export const sitio: Sitio = {
  nombre: "Sebastián Valdez Studio",
  titulo: "Sebastian Valdez Studio",
  descripcion:
    "Portafolio creativo de personajes, escenarios y procesos realizados con plastilina.",
  autor: "Sebastián Valdez",
  correo: "sebcastillo000@gmail.com",
};

// Redes sociales (se usan en los datos estructurados para Google)
export const redes = [
  { nombre: "Instagram", href: "https://www.instagram.com/mrfrank_99/" },
  { nombre: "WhatsApp", href: "https://wa.me/593982116108" },
];
