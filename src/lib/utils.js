export function slugify(value = "") {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `registro-${Date.now()}`;
}

export function formatDate(date) {
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "medium" }).format(new Date(date));
}

export function formatStatus(status) {
  return ({
    DISPONIBLE: "Disponible",
    PRESTADO: "Prestado",
    RESERVADO: "Reservado",
    BAJA: "De baja"
  })[status] || status;
}

export function getErrorMessage(error) {
  if (error === "duplicate") return "Ya existe un registro con ese ISBN, código o URL.";
  if (error === "related") return "No se puede eliminar porque tiene ejemplares asociados.";
  if (error === "required") return "Completa todos los campos obligatorios.";
  if (error === "image") return "No se ha podido procesar la imagen. Comprueba el formato y el tamaño.";
  return error ? "Se ha producido un error. Revisa los datos e inténtalo de nuevo." : "";
}
