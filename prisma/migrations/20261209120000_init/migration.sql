CREATE TYPE "EstadoEjemplar" AS ENUM ('DISPONIBLE', 'PRESTADO', 'RESERVADO', 'BAJA');

CREATE TABLE "Biblioteca" (
  "id" SERIAL NOT NULL,
  "nombre" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "descripcion" TEXT NOT NULL,
  "direccion" TEXT NOT NULL,
  "localidad" TEXT NOT NULL,
  "telefono" TEXT,
  "email" TEXT,
  "horario" TEXT,
  "imagenUrl" TEXT,
  "imagenPublicId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Biblioteca_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Libro" (
  "id" SERIAL NOT NULL,
  "titulo" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "isbn" TEXT NOT NULL,
  "sinopsis" TEXT NOT NULL,
  "editorial" TEXT,
  "anioPublicacion" INTEGER,
  "genero" TEXT NOT NULL,
  "portadaUrl" TEXT,
  "portadaPublicId" TEXT,
  "destacado" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Libro_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Autor" (
  "id" SERIAL NOT NULL,
  "nombre" TEXT NOT NULL,
  "apellidos" TEXT NOT NULL,
  "biografia" TEXT,
  "nacionalidad" TEXT,
  "fotoUrl" TEXT,
  "fotoPublicId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Autor_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "LibroAutor" (
  "libroId" INTEGER NOT NULL,
  "autorId" INTEGER NOT NULL,
  "orden" INTEGER,
  CONSTRAINT "LibroAutor_pkey" PRIMARY KEY ("libroId", "autorId")
);
CREATE TABLE "Ejemplar" (
  "id" SERIAL NOT NULL,
  "codigo" TEXT NOT NULL,
  "estado" "EstadoEjemplar" NOT NULL DEFAULT 'DISPONIBLE',
  "ubicacion" TEXT,
  "fechaAlta" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "bibliotecaId" INTEGER NOT NULL,
  "libroId" INTEGER NOT NULL,
  CONSTRAINT "Ejemplar_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Biblioteca_slug_key" ON "Biblioteca"("slug");
CREATE INDEX "Biblioteca_localidad_idx" ON "Biblioteca"("localidad");
CREATE UNIQUE INDEX "Libro_slug_key" ON "Libro"("slug");
CREATE UNIQUE INDEX "Libro_isbn_key" ON "Libro"("isbn");
CREATE INDEX "Libro_titulo_idx" ON "Libro"("titulo");
CREATE INDEX "Libro_genero_idx" ON "Libro"("genero");
CREATE INDEX "Autor_apellidos_nombre_idx" ON "Autor"("apellidos", "nombre");
CREATE INDEX "LibroAutor_autorId_idx" ON "LibroAutor"("autorId");
CREATE UNIQUE INDEX "Ejemplar_codigo_key" ON "Ejemplar"("codigo");
CREATE INDEX "Ejemplar_bibliotecaId_idx" ON "Ejemplar"("bibliotecaId");
CREATE INDEX "Ejemplar_libroId_idx" ON "Ejemplar"("libroId");
CREATE INDEX "Ejemplar_estado_idx" ON "Ejemplar"("estado");
ALTER TABLE "LibroAutor" ADD CONSTRAINT "LibroAutor_libroId_fkey" FOREIGN KEY ("libroId") REFERENCES "Libro"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LibroAutor" ADD CONSTRAINT "LibroAutor_autorId_fkey" FOREIGN KEY ("autorId") REFERENCES "Autor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Ejemplar" ADD CONSTRAINT "Ejemplar_bibliotecaId_fkey" FOREIGN KEY ("bibliotecaId") REFERENCES "Biblioteca"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Ejemplar" ADD CONSTRAINT "Ejemplar_libroId_fkey" FOREIGN KEY ("libroId") REFERENCES "Libro"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
