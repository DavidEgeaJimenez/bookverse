import Image from "next/image";

function Field({ label, name, defaultValue = "", required = false, type = "text", placeholder = "", hint = "" }) {
  return <label className="field"><span>{label}{required && " *"}</span><input name={name} type={type} defaultValue={defaultValue ?? ""} required={required} placeholder={placeholder}/>{hint && <small>{hint}</small>}</label>;
}

export function BibliotecaForm({ action, item }) {
  return <form action={action} className="admin-form">
    {item && <input type="hidden" name="id" value={item.id}/>}
    <div className="form-grid">
      <Field label="Nombre de la biblioteca" name="nombre" defaultValue={item?.nombre} required/>
      <Field label="Slug (URL)" name="slug" defaultValue={item?.slug} placeholder="Se genera desde el nombre"/>
      <Field label="Dirección" name="direccion" defaultValue={item?.direccion} required/>
      <Field label="Localidad" name="localidad" defaultValue={item?.localidad} required/>
      <Field label="Teléfono" name="telefono" defaultValue={item?.telefono}/>
      <Field label="Correo electrónico" name="email" type="email" defaultValue={item?.email}/>
      <Field label="Horario" name="horario" defaultValue={item?.horario} placeholder="Lunes a sábado · 09:00–20:00"/>
      <label className="field field-full"><span>Descripción *</span><textarea name="descripcion" defaultValue={item?.descripcion || ""} required rows={4}/></label>
      <label className="field field-full"><span>Fotografía de la biblioteca</span><input type="file" name="imagen" accept="image/png,image/jpeg,image/webp,image/avif"/><small>JPG, PNG, WEBP o AVIF. Máximo 5 MB. Se almacena en Cloudinary.</small></label>
      {item?.imagenUrl && <div className="existing-image"><Image src={item.imagenUrl} alt="Imagen actual" width={180} height={110}/><span>Imagen actual</span></div>}
    </div>
    <div className="form-actions"><button className="button button-primary" type="submit">{item ? "Guardar cambios" : "Crear biblioteca"}</button></div>
  </form>;
}

export function AutorForm({ action, item }) {
  return <form action={action} className="admin-form">
    {item && <input type="hidden" name="id" value={item.id}/>}
    <div className="form-grid">
      <Field label="Nombre" name="nombre" defaultValue={item?.nombre} required/>
      <Field label="Apellidos" name="apellidos" defaultValue={item?.apellidos} required/>
      <Field label="Nacionalidad" name="nacionalidad" defaultValue={item?.nacionalidad}/>
      <label className="field field-full"><span>Biografía</span><textarea name="biografia" defaultValue={item?.biografia || ""} rows={5}/></label>
      <label className="field field-full"><span>Fotografía del autor</span><input type="file" name="foto" accept="image/png,image/jpeg,image/webp,image/avif"/><small>JPG, PNG, WEBP o AVIF. Máximo 5 MB.</small></label>
      {item?.fotoUrl && <div className="existing-image"><Image src={item.fotoUrl} alt="Fotografía actual" width={100} height={100}/><span>Imagen actual</span></div>}
    </div>
    <div className="form-actions"><button className="button button-primary" type="submit">{item ? "Guardar cambios" : "Crear autor"}</button></div>
  </form>;
}

export function LibroForm({ action, item, authors }) {
  const selected = new Set(item?.autores?.map((x) => x.autorId) || []);
  return <form action={action} className="admin-form">
    {item && <input type="hidden" name="id" value={item.id}/>}
    <div className="form-grid">
      <Field label="Título" name="titulo" defaultValue={item?.titulo} required/>
      <Field label="Slug (URL)" name="slug" defaultValue={item?.slug} placeholder="Se genera desde el título"/>
      <Field label="ISBN" name="isbn" defaultValue={item?.isbn} required/>
      <Field label="Género" name="genero" defaultValue={item?.genero} required placeholder="Misterio, novela, fantasía..."/>
      <Field label="Editorial" name="editorial" defaultValue={item?.editorial}/>
      <Field label="Año de publicación" name="anioPublicacion" type="number" defaultValue={item?.anioPublicacion} />
      <label className="field field-full"><span>Sinopsis *</span><textarea name="sinopsis" defaultValue={item?.sinopsis || ""} required rows={5}/></label>
      <label className="field field-full"><span>Autores * (puedes seleccionar varios con Ctrl o Cmd)</span><select name="autores" multiple required defaultValue={[...selected].map(String)} size={Math.min(Math.max(authors.length, 4), 8)}>{authors.map((author) => <option key={author.id} value={author.id}>{author.nombre} {author.apellidos}</option>)}</select><small>La selección se guarda en la tabla intermedia LibroAutor (relación N:M).</small></label>
      <label className="field field-full"><span>Portada del libro</span><input type="file" name="portada" accept="image/png,image/jpeg,image/webp,image/avif"/><small>JPG, PNG, WEBP o AVIF. Máximo 5 MB.</small></label>
      {item?.portadaUrl && <div className="existing-image"><Image src={item.portadaUrl} alt="Portada actual" width={90} height={130}/><span>Portada actual</span></div>}
      <label className="checkbox-field"><input name="destacado" type="checkbox" defaultChecked={item?.destacado || false}/> Mostrar como libro destacado en la página de inicio</label>
    </div>
    <div className="form-actions"><button className="button button-primary" type="submit">{item ? "Guardar cambios" : "Crear libro"}</button></div>
  </form>;
}

export function EjemplarForm({ action, item, libraries, books }) {
  return <form action={action} className="admin-form">
    {item && <input type="hidden" name="id" value={item.id}/>}
    <div className="form-grid">
      <Field label="Código de inventario" name="codigo" defaultValue={item?.codigo} required placeholder="BV-0001"/>
      <label className="field"><span>Estado *</span><select name="estado" defaultValue={item?.estado || "DISPONIBLE"}><option value="DISPONIBLE">Disponible</option><option value="PRESTADO">Prestado</option><option value="RESERVADO">Reservado</option><option value="BAJA">De baja</option></select></label>
      <label className="field"><span>Biblioteca *</span><select name="bibliotecaId" defaultValue={item?.bibliotecaId || ""} required><option value="" disabled>Selecciona una biblioteca</option>{libraries.map((library) => <option value={library.id} key={library.id}>{library.nombre} · {library.localidad}</option>)}</select></label>
      <label className="field"><span>Libro *</span><select name="libroId" defaultValue={item?.libroId || ""} required><option value="" disabled>Selecciona un libro</option>{books.map((book) => <option value={book.id} key={book.id}>{book.titulo}</option>)}</select></label>
      <Field label="Ubicación" name="ubicacion" defaultValue={item?.ubicacion} placeholder="Estantería A-2"/>
    </div>
    <div className="form-actions"><button className="button button-primary" type="submit">{item ? "Guardar cambios" : "Crear ejemplar"}</button></div>
  </form>;
}
