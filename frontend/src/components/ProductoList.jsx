export default function ProductoList({
  productos,
  onEditar,
  onEliminar
}) {

  if (!productos.length) {
    return <p>No hay productos</p>;
  }

  return (
    <div>

      {productos.map(p => (

        <div
          key={p.id}
          style={{
            border: '1px solid gray',
            padding: '10px',
            marginBottom: '10px'
          }}
        >

          <h3>{p.nombre}</h3>

          <p>Precio: ${p.precio}</p>

          <p>Categoría: {p.categoria}</p>

          <p>Stock: {p.stock}</p>

          <button onClick={() => onEditar(p)}>
            Editar
          </button>

          <button onClick={() => onEliminar(p.id)}>
            Eliminar
          </button>

        </div>

      ))}

    </div>
  );
}