import { useEffect, useState } from 'react'
import axios from 'axios'

import ProductoForm from './components/ProductoForm'
import ProductoList from './components/ProductoList'

const API = import.meta.env.VITE_API_URL

function App() {

  const [productos, setProductos] = useState([])
  const [productoEditar, setProductoEditar] = useState(null)

  useEffect(() => {
    cargarProductos()
  }, [])

  const cargarProductos = async () => {

    try {

      const response = await axios.get(`${API}/productos`)

      setProductos(response.data)

    } catch (error) {

      console.log(error)

    }

  }

  const guardarProducto = async (form) => {

    try {

      if (productoEditar) {

        await axios.put(
          `${API}/productos/${productoEditar.id}`,
          form
        )

        setProductoEditar(null)

      } else {

        await axios.post(
          `${API}/productos`,
          form
        )

      }

      cargarProductos()

    } catch (error) {

      console.log(error)

    }

  }

  const eliminarProducto = async (id) => {

    try {

      await axios.delete(`${API}/productos/${id}`)

      cargarProductos()

    } catch (error) {

      console.log(error)

    }

  }

  return (
    <div style={{ padding: '20px' }}>

      <h1>CRUD React + Node</h1>

      <ProductoForm
        onGuardar={guardarProducto}
        productoEditar={productoEditar}
        onCancelar={() => setProductoEditar(null)}
      />

      <hr />

      <ProductoList
        productos={productos}
        onEditar={setProductoEditar}
        onEliminar={eliminarProducto}
      />

    </div>
  )
}

export default App