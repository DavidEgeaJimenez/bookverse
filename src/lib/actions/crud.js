"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { uploadImage, deleteImage } from "@/lib/cloudinary";
import { slugify } from "@/lib/utils";

const text = (form, key) => String(form.get(key) ?? "").trim();
const optional = (form, key) => text(form, key) || null;
const intOrNull = (value) => value && Number.isInteger(Number(value)) ? Number(value) : null;
const idsFrom = (form, key) => form.getAll(key).map(Number).filter((n) => Number.isInteger(n) && n > 0);
const fail = (path, code) => redirect(`${path}?error=${code}`);
const refresh = (...paths) => paths.forEach((path) => revalidatePath(path));

// FUNCION SAFEIMAGE
async function safeImage(file, folder) {
    try {
        return await uploadImage(file, folder);
    } catch (error) {
        console.error("[CLOUDINARY] Error:", error.message);
        fail("/admin/bibliotecas/nuevo", "image");
    }
}


// BIBLIOTECAS
export async function createBiblioteca(formData) {
  await requireAdmin();
  const nombre = text(formData, "nombre");
  const direccion = text(formData, "direccion");
  const localidad = text(formData, "localidad");
  const descripcion = text(formData, "descripcion");
  if (!nombre || !direccion || !localidad || !descripcion) fail("/admin/bibliotecas/nuevo", "required");
  const image = await safeImage(formData.get("imagen"), "bibliotecas");
  try {
    await prisma.biblioteca.create({ data: {
      nombre, slug: slugify(text(formData, "slug") || nombre), direccion, localidad, descripcion,
      telefono: optional(formData, "telefono"), email: optional(formData, "email"), horario: optional(formData, "horario"),
      imagenUrl: image?.url, imagenPublicId: image?.publicId
    }});
  } catch (error) {
    if (image?.publicId) await deleteImage(image.publicId).catch(() => {});
    fail("/admin/bibliotecas/nuevo", error.code === "P2002" ? "duplicate" : "1");
  }
  refresh("/", "/bibliotecas", "/admin/bibliotecas", "/admin");
  redirect("/admin/bibliotecas");
}

export async function updateBiblioteca(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id"));
  const actual = await prisma.biblioteca.findUnique({ where: { id } });
  if (!actual) redirect("/admin/bibliotecas");
  const nombre = text(formData, "nombre"), direccion = text(formData, "direccion"), localidad = text(formData, "localidad"), descripcion = text(formData, "descripcion");
  if (!nombre || !direccion || !localidad || !descripcion) fail(`/admin/bibliotecas/${id}/editar`, "required");
  let image = null;
  try { image = await uploadImage(formData.get("imagen"), "bibliotecas"); }
  catch { fail(`/admin/bibliotecas/${id}/editar`, "image"); }
  try {
    await prisma.biblioteca.update({ where: { id }, data: {
      nombre, slug: slugify(text(formData, "slug") || nombre), direccion, localidad, descripcion,
      telefono: optional(formData, "telefono"), email: optional(formData, "email"), horario: optional(formData, "horario"),
      ...(image ? { imagenUrl: image.url, imagenPublicId: image.publicId } : {})
    }});
  } catch (error) {
    if (image?.publicId) await deleteImage(image.publicId).catch(() => {});
    fail(`/admin/bibliotecas/${id}/editar`, error.code === "P2002" ? "duplicate" : "1");
  }
  if (image && actual.imagenPublicId) await deleteImage(actual.imagenPublicId).catch(() => {});
  refresh("/", "/bibliotecas", `/bibliotecas/${actual.slug}`, "/admin/bibliotecas", "/admin");
  redirect("/admin/bibliotecas");
}

export async function deleteBiblioteca(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id"));
  const item = await prisma.biblioteca.findUnique({ where: { id } });
  if (!item) redirect("/admin/bibliotecas");
  if (await prisma.ejemplar.count({ where: { bibliotecaId: id } })) fail("/admin/bibliotecas", "related");
  await prisma.biblioteca.delete({ where: { id } });
  await deleteImage(item.imagenPublicId).catch(() => {});
  refresh("/", "/bibliotecas", "/admin/bibliotecas", "/admin");
  redirect("/admin/bibliotecas");
}

// AUTORES
export async function createAutor(formData) {
  await requireAdmin();
  const nombre = text(formData, "nombre"), apellidos = text(formData, "apellidos");
  if (!nombre || !apellidos) fail("/admin/autores/nuevo", "required");
  let image = null;
  try { image = await uploadImage(formData.get("foto"), "autores"); } catch { fail("/admin/autores/nuevo", "image"); }
  await prisma.autor.create({ data: { nombre, apellidos, biografia: optional(formData, "biografia"), nacionalidad: optional(formData, "nacionalidad"), fotoUrl: image?.url, fotoPublicId: image?.publicId } });
  refresh("/autores", "/admin/autores", "/admin");
  redirect("/admin/autores");
}

export async function updateAutor(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id"));
  const old = await prisma.autor.findUnique({ where: { id } });
  if (!old) redirect("/admin/autores");
  const nombre = text(formData, "nombre"), apellidos = text(formData, "apellidos");
  if (!nombre || !apellidos) fail(`/admin/autores/${id}/editar`, "required");
  let image = null;
  try { image = await uploadImage(formData.get("foto"), "autores"); } catch { fail(`/admin/autores/${id}/editar`, "image"); }
  await prisma.autor.update({ where: { id }, data: { nombre, apellidos, biografia: optional(formData, "biografia"), nacionalidad: optional(formData, "nacionalidad"), ...(image ? { fotoUrl: image.url, fotoPublicId: image.publicId } : {}) } });
  if (image && old.fotoPublicId) await deleteImage(old.fotoPublicId).catch(() => {});
  refresh("/autores", `/autores/${id}`, "/admin/autores", "/admin");
  redirect("/admin/autores");
}

export async function deleteAutor(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id"));
  const item = await prisma.autor.findUnique({ where: { id } });
  if (!item) redirect("/admin/autores");
  await prisma.autor.delete({ where: { id } });
  await deleteImage(item.fotoPublicId).catch(() => {});
  refresh("/autores", "/catalogo", "/admin/autores", "/admin");
  redirect("/admin/autores");
}

// LIBROS
export async function createLibro(formData) {
  await requireAdmin();
  const titulo = text(formData, "titulo"), isbn = text(formData, "isbn"), sinopsis = text(formData, "sinopsis"), genero = text(formData, "genero");
  const autorIds = idsFrom(formData, "autores");
  if (!titulo || !isbn || !sinopsis || !genero || autorIds.length === 0) fail("/admin/libros/nuevo", "required");
  let image = null;
  try { image = await uploadImage(formData.get("portada"), "libros"); } catch { fail("/admin/libros/nuevo", "image"); }
  try {
    await prisma.libro.create({ data: {
      titulo, slug: slugify(text(formData, "slug") || titulo), isbn, sinopsis, genero,
      editorial: optional(formData, "editorial"), anioPublicacion: intOrNull(text(formData, "anioPublicacion")),
      destacado: formData.get("destacado") === "on", portadaUrl: image?.url, portadaPublicId: image?.publicId,
      autores: { create: autorIds.map((autorId, index) => ({ autor: { connect: { id: autorId } }, orden: index + 1 })) }
    }});
  } catch (error) {
    if (image?.publicId) await deleteImage(image.publicId).catch(() => {});
    fail("/admin/libros/nuevo", error.code === "P2002" ? "duplicate" : "1");
  }
  refresh("/", "/catalogo", "/admin/libros", "/admin");
  redirect("/admin/libros");
}

export async function updateLibro(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id"));
  const old = await prisma.libro.findUnique({ where: { id } });
  if (!old) redirect("/admin/libros");
  const titulo = text(formData, "titulo"), isbn = text(formData, "isbn"), sinopsis = text(formData, "sinopsis"), genero = text(formData, "genero");
  const autorIds = idsFrom(formData, "autores");
  if (!titulo || !isbn || !sinopsis || !genero || autorIds.length === 0) fail(`/admin/libros/${id}/editar`, "required");
  let image = null;
  try { image = await uploadImage(formData.get("portada"), "libros"); } catch { fail(`/admin/libros/${id}/editar`, "image"); }
  try {
    await prisma.libro.update({ where: { id }, data: {
      titulo, slug: slugify(text(formData, "slug") || titulo), isbn, sinopsis, genero,
      editorial: optional(formData, "editorial"), anioPublicacion: intOrNull(text(formData, "anioPublicacion")),
      destacado: formData.get("destacado") === "on",
      ...(image ? { portadaUrl: image.url, portadaPublicId: image.publicId } : {}),
      autores: { deleteMany: {}, create: autorIds.map((autorId, index) => ({ autor: { connect: { id: autorId } }, orden: index + 1 })) }
    }});
  } catch (error) {
    if (image?.publicId) await deleteImage(image.publicId).catch(() => {});
    fail(`/admin/libros/${id}/editar`, error.code === "P2002" ? "duplicate" : "1");
  }
  if (image && old.portadaPublicId) await deleteImage(old.portadaPublicId).catch(() => {});
  refresh("/", "/catalogo", `/catalogo/${old.slug}`, "/admin/libros", "/admin");
  redirect("/admin/libros");
}

export async function deleteLibro(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id"));
  const item = await prisma.libro.findUnique({ where: { id } });
  if (!item) redirect("/admin/libros");
  if (await prisma.ejemplar.count({ where: { libroId: id } })) fail("/admin/libros", "related");
  await prisma.libro.delete({ where: { id } });
  await deleteImage(item.portadaPublicId).catch(() => {});
  refresh("/", "/catalogo", "/admin/libros", "/admin");
  redirect("/admin/libros");
}

// EJEMPLARES
export async function createEjemplar(formData) {
  await requireAdmin();
  const codigo = text(formData, "codigo"), bibliotecaId = Number(text(formData, "bibliotecaId")), libroId = Number(text(formData, "libroId"));
  if (!codigo || !bibliotecaId || !libroId) fail("/admin/ejemplares", "required");
  try {
    await prisma.ejemplar.create({ data: { codigo, bibliotecaId, libroId, estado: text(formData, "estado") || "DISPONIBLE", ubicacion: optional(formData, "ubicacion") } });
  } catch (error) { fail("/admin/ejemplares", error.code === "P2002" ? "duplicate" : "1"); }
  refresh("/", "/catalogo", "/bibliotecas", "/admin/ejemplares", "/admin");
  redirect("/admin/ejemplares");
}

export async function updateEjemplar(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id")), codigo = text(formData, "codigo");
  const bibliotecaId = Number(text(formData, "bibliotecaId")), libroId = Number(text(formData, "libroId"));
  if (!codigo || !bibliotecaId || !libroId) fail("/admin/ejemplares", "required");
  try {
    await prisma.ejemplar.update({ where: { id }, data: { codigo, bibliotecaId, libroId, estado: text(formData, "estado"), ubicacion: optional(formData, "ubicacion") } });
  } catch (error) { fail("/admin/ejemplares", error.code === "P2002" ? "duplicate" : "1"); }
  refresh("/", "/catalogo", "/bibliotecas", "/admin/ejemplares", "/admin");
  redirect("/admin/ejemplares");
}

export async function deleteEjemplar(formData) {
  await requireAdmin();
  const id = Number(text(formData, "id"));
  await prisma.ejemplar.delete({ where: { id } });
  refresh("/", "/catalogo", "/bibliotecas", "/admin/ejemplares", "/admin");
  redirect("/admin/ejemplares");
}
