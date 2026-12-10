import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

if (!process.env.DATABASE_URL) throw new Error("Configura DATABASE_URL antes de ejecutar el seed.");
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const libraries = [
  { nombre: "BookVerse Centro", slug: "bookverse-centro", localidad: "Córdoba", direccion: "Plaza de las Tendillas, 4", descripcion: "El corazón de nuestra red: un espacio para descubrir nuevas historias en pleno centro histórico.", horario: "Lunes a sábado · 09:00–20:00", telefono: "957 000 101" },
  { nombre: "BookVerse Alameda", slug: "bookverse-alameda", localidad: "Sevilla", direccion: "Calle Feria, 28", descripcion: "Una biblioteca luminosa, abierta a lectores curiosos y actividades culturales.", horario: "Lunes a viernes · 09:30–20:30", telefono: "954 000 202" },
  { nombre: "BookVerse Albaicín", slug: "bookverse-albaicin", localidad: "Granada", direccion: "Cuesta de San Gregorio, 12", descripcion: "Un rincón tranquilo entre calles históricas para leer, estudiar y compartir.", horario: "Lunes a sábado · 10:00–19:30", telefono: "958 000 303" },
  { nombre: "BookVerse Mediterráneo", slug: "bookverse-mediterraneo", localidad: "Málaga", direccion: "Calle Compañía, 16", descripcion: "Nuestra sucursal junto al centro cultural, con un catálogo pensado para todas las edades.", horario: "Lunes a sábado · 09:00–20:00", telefono: "951 000 404" }
];

const authors = [
  { nombre: "Miguel", apellidos: "de Cervantes", nacionalidad: "España", biografia: "Escritor español, autor de una de las obras más influyentes de la literatura universal." },
  { nombre: "Federico", apellidos: "García Lorca", nacionalidad: "España", biografia: "Poeta y dramaturgo granadino, figura fundamental de la literatura española del siglo XX." },
  { nombre: "Jane", apellidos: "Austen", nacionalidad: "Reino Unido", biografia: "Novelista británica conocida por su aguda mirada sobre la sociedad y las relaciones humanas." },
  { nombre: "George", apellidos: "Orwell", nacionalidad: "Reino Unido", biografia: "Escritor y periodista británico, autor de novelas y ensayos sobre política y sociedad." },
  { nombre: "Isabel", apellidos: "Allende", nacionalidad: "Chile", biografia: "Escritora chilena reconocida por sus novelas de memoria, familia e historia." },
  { nombre: "Gabriel", apellidos: "García Márquez", nacionalidad: "Colombia", biografia: "Escritor colombiano y referente de la literatura en español del siglo XX." },
  { nombre: "Mary", apellidos: "Shelley", nacionalidad: "Reino Unido", biografia: "Novelista británica, autora de Frankenstein, una obra pionera de la ciencia ficción." },
  { nombre: "Antoine", apellidos: "de Saint-Exupéry", nacionalidad: "Francia", biografia: "Escritor y aviador francés, conocido por El Principito." },
  { nombre: "Carlos", apellidos: "Ruiz Zafón", nacionalidad: "España", biografia: "Novelista español, autor de historias ambientadas en una Barcelona literaria y misteriosa." },
  { nombre: "Elena", apellidos: "Poniatowska", nacionalidad: "México", biografia: "Escritora y periodista mexicana, reconocida por su obra narrativa y testimonial." }
];

const books = [
  { titulo: "Don Quijote de la Mancha", isbn: "9780000000001", genero: "Clásico", editorial: "Biblioteca Universal", anioPublicacion: 1605, sinopsis: "Un hidalgo manchego decide convertirse en caballero andante y salir al mundo acompañado por Sancho Panza.", autores: [0], destacado: true },
  { titulo: "La casa de Bernarda Alba", isbn: "9780000000002", genero: "Teatro", editorial: "Letras del Sur", anioPublicacion: 1936, sinopsis: "Tras la muerte de su segundo marido, Bernarda impone un luto estricto a sus cinco hijas, encerrando la casa en una tensión creciente.", autores: [1], destacado: true },
  { titulo: "Orgullo y prejuicio", isbn: "9780000000003", genero: "Romance", editorial: "Austen Press", anioPublicacion: 1813, sinopsis: "Elizabeth Bennet y Fitzwilliam Darcy deberán revisar sus primeras impresiones para descubrir qué sienten realmente.", autores: [2], destacado: true },
  { titulo: "1984", isbn: "9780000000004", genero: "Distopía", editorial: "North Books", anioPublicacion: 1949, sinopsis: "Winston Smith vive bajo la vigilancia constante del Gran Hermano y empieza a cuestionar el mundo que le rodea.", autores: [3], destacado: true },
  { titulo: "La ciudad de las bestias", isbn: "9780000000005", genero: "Aventura", editorial: "Sur Editorial", anioPublicacion: 2002, sinopsis: "Una aventura por la selva amazónica que mezcla misterio, naturaleza y descubrimiento personal.", autores: [4], destacado: false },
  { titulo: "Cien años de soledad", isbn: "9780000000006", genero: "Realismo mágico", editorial: "Macondo", anioPublicacion: 1967, sinopsis: "La historia de varias generaciones de la familia Buendía en el mítico pueblo de Macondo.", autores: [5], destacado: true },
  { titulo: "Frankenstein", isbn: "9780000000007", genero: "Ciencia ficción", editorial: "Classic Lab", anioPublicacion: 1818, sinopsis: "Victor Frankenstein crea una criatura que le hará enfrentarse a los límites de la ciencia y la responsabilidad.", autores: [6], destacado: false },
  { titulo: "El principito", isbn: "9780000000008", genero: "Fábula", editorial: "Pequeñas Órbitas", anioPublicacion: 1943, sinopsis: "Un aviador conoce a un pequeño viajero que le enseña a mirar el mundo desde otra perspectiva.", autores: [7], destacado: true },
  { titulo: "La sombra del viento", isbn: "9780000000009", genero: "Misterio", editorial: "Lumen", anioPublicacion: 2001, sinopsis: "En la Barcelona de posguerra, Daniel descubre un libro que le conducirá a un misterio literario.", autores: [8], destacado: true },
  { titulo: "La piel del cielo", isbn: "9780000000010", genero: "Narrativa", editorial: "Horizonte", anioPublicacion: 2001, sinopsis: "Una historia sobre la ciencia, la pasión y las decisiones que marcan una vida.", autores: [9], destacado: false },
  { titulo: "Cartas desde el sur", isbn: "9780000000011", genero: "Narrativa", editorial: "BookVerse Ediciones", anioPublicacion: 2020, sinopsis: "Un intercambio de cartas conecta a dos desconocidos a través de distintas ciudades andaluzas.", autores: [4, 9], destacado: false },
  { titulo: "El jardín de las preguntas", isbn: "9780000000012", genero: "Filosofía", editorial: "BookVerse Ediciones", anioPublicacion: 2022, sinopsis: "Un recorrido narrativo por las preguntas cotidianas que nos ayudan a comprender quiénes somos.", autores: [1, 7], destacado: false },
  { titulo: "La biblioteca de medianoche", isbn: "9780000000013", genero: "Fantasía", editorial: "Nuevas Lecturas", anioPublicacion: 2021, sinopsis: "Entre infinitas posibilidades, una biblioteca permite imaginar las vidas que podrían haber sido.", autores: [2, 8], destacado: false },
  { titulo: "Relatos para volver", isbn: "9780000000014", genero: "Relatos", editorial: "BookVerse Ediciones", anioPublicacion: 2023, sinopsis: "Una colección de relatos breves sobre los lugares, las personas y los recuerdos que nos acompañan.", autores: [3, 5], destacado: false },
  { titulo: "El mapa de los días", isbn: "9780000000015", genero: "Aventura", editorial: "Nuevas Lecturas", anioPublicacion: 2024, sinopsis: "Dos hermanos encuentran un mapa antiguo que les invita a recorrer los secretos de su ciudad.", autores: [0, 6], destacado: false }
];

try {
  const existing = await prisma.libro.count();
  if (existing > 0) {
    console.log("La base de datos ya contiene libros. No se han duplicado los datos de ejemplo.");
  } else {
    const createdLibraries = [];
    for (const data of libraries) createdLibraries.push(await prisma.biblioteca.create({ data }));
    const createdAuthors = [];
    for (const data of authors) createdAuthors.push(await prisma.autor.create({ data }));
    const createdBooks = [];
    for (const [index, data] of books.entries()) {
      const created = await prisma.libro.create({
        data: {
          titulo: data.titulo,
          slug: data.titulo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
          isbn: data.isbn,
          genero: data.genero,
          editorial: data.editorial,
          anioPublicacion: data.anioPublicacion,
          sinopsis: data.sinopsis,
          destacado: data.destacado,
          autores: { create: data.autores.map((authorIndex, order) => ({ autor: { connect: { id: createdAuthors[authorIndex].id } }, orden: order + 1 })) }
        }
      });
      createdBooks.push(created);
    }
    let copyNumber = 1;
    for (let bookIndex = 0; bookIndex < createdBooks.length; bookIndex++) {
      const book = createdBooks[bookIndex];
      const copies = bookIndex % 4 === 0 ? 3 : bookIndex % 3 === 0 ? 1 : 2;
      for (let copy = 0; copy < copies; copy++) {
        const library = createdLibraries[(bookIndex + copy) % createdLibraries.length];
        const states = ["DISPONIBLE", "PRESTADO", "DISPONIBLE", "RESERVADO"];
        await prisma.ejemplar.create({
          data: {
            codigo: `BV-${String(copyNumber++).padStart(4, "0")}`,
            estado: states[(bookIndex + copy) % states.length],
            ubicacion: `Estantería ${String.fromCharCode(65 + (bookIndex % 6))}-${copy + 1}`,
            libroId: book.id,
            bibliotecaId: library.id
          }
        });
      }
    }
    console.log(`Seed completado: ${createdLibraries.length} bibliotecas, ${createdAuthors.length} autores, ${createdBooks.length} libros y ${copyNumber - 1} ejemplares.`);
  }
} finally {
  await prisma.$disconnect();
}
