import { useState, useEffect } from 'react'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [actividades, setActividades] = useState([])
  const [errorActividades, setErrorActividades] = useState('')

  // Estados para el formulario de nueva actividad
  const [tipo, setTipo] = useState('BICI')
  const [distanciaKm, setDistanciaKm] = useState('')
  const [duracionMinutos, setDuracionMinutos] = useState('')
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0])
  const [notas, setNotas] = useState('')

  const cargarActividades = async (jwt) => {
    setErrorActividades('')
    try {
      const respuesta = await fetch('http://localhost:8080/api/actividades', {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      })

      if (!respuesta.ok) {
        setErrorActividades('No se pudieron cargar las actividades (' + respuesta.status + ')')
        return
      }

      const datos = await respuesta.json()
      setActividades(datos)
    } catch (error) {
      console.error(error)
      setErrorActividades('Error de red al cargar actividades.')
    }
  }

  useEffect(() => {
    if (!token) return
    cargarActividades(token)
  }, [token])

  const manejarLogin = async (e) => {
    e.preventDefault()
    setMensaje('Conectando...')

    try {
      const respuesta = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      if (!respuesta.ok) {
        setMensaje('Error: credenciales incorrectas (' + respuesta.status + ')')
        return
      }

      const datos = await respuesta.json()
      const jwt = datos.token || datos.accessToken
      localStorage.setItem('token', jwt)
      setToken(jwt)
      setMensaje('')
    } catch (error) {
      console.error(error)
      setMensaje('Error de red: ¿Está encendido el backend?')
    }
  }

  const crearActividad = async (e) => {
    e.preventDefault()
    setErrorActividades('')

    try {
      const respuesta = await fetch('http://localhost:8080/api/actividades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          tipo,
          distanciaKm: Number(distanciaKm),
          duracionMinutos: Number(duracionMinutos),
          fecha,
          notas,
        }),
      })

      if (!respuesta.ok) {
        setErrorActividades('Error al crear actividad (' + respuesta.status + ')')
        return
      }

      // Limpiamos el formulario y recargamos la lista
      setDistanciaKm('')
      setDuracionMinutos('')
      setNotas('')
      cargarActividades(token)
    } catch (error) {
      console.error(error)
      setErrorActividades('Error de red al guardar la actividad.')
    }
  }

  const borrarActividad  =  async (id) =>{
    setErrorActividades('')

    try {
      const respuesta = await fetch(`http://localhost:8080/api/actividades/${id}`, {
        method: 'DELETE',
      headers:{
        Authorization: `Bearer ${token}`,
      },
      })
      if(!respuesta.ok){
        setErrorActividades('No se pudo borrrar la activcidad(' + respuesta.status + ')')
        return
      }
      //Recargamos la lista para que desaparezca de la pantalla
      cargarActividades(token)
    } catch (error) {
      console.error(error)
      setErrorActividades('Error de red al borrarla actividad')     
    }
  }

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    setToken('')
    setActividades([])
    setEmail('')
    setPassword('')
  }

  if (token) {
    return (
      <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>FullGas - Mis Actividades</h1>
          <button onClick={cerrarSesion}>Cerrar sesión</button>
        </div>

        <form
          onSubmit={crearActividad}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            border: '1px solid #444',
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '24px',
          }}
        >
          <h3 style={{ margin: 0 }}>Nueva actividad</h3>

          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="BICI">BICI</option>
            <option value="CORRER">CORRER</option>
            <option value="GIMNASIO">GIMNASIO</option>
          </select>

          <input
            type="number"
            step="0.1"
            placeholder="Distancia (km)"
            value={distanciaKm}
            onChange={(e) => setDistanciaKm(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Duración (minutos)"
            value={duracionMinutos}
            onChange={(e) => setDuracionMinutos(e.target.value)}
            required
          />

          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Notas"
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
          />

          <button type="submit">Guardar actividad</button>
        </form>

        {errorActividades && <p style={{ color: 'red' }}>{errorActividades}</p>}

        {actividades.length === 0 ? (
          <p>No tienes actividades registradas todavía.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {actividades.map((act) => (
              <li
                key={act.id}
                style={{
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '12px',
                  marginBottom: '10px',
                }}
              >
                
                <strong>{act.tipo}</strong> — {act.distanciaKm} km ({act.duracionMinutos} min)
                <div style={{ fontSize: '0.9em', color: '#aaa' }}>Fecha: {act.fecha}</div>
                {act.notas && <div style={{ marginTop: '4px' }}>{act.notas}</div>}
                <button onClick={() => borrarActividad(act.id)} style={{ marginTop: '8px' }}>
                  Borrar
                </button>
              </li>              
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>FullGas - Iniciar Sesión</h1>

      <form onSubmit={manejarLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Entrar</button>
      </form>

      {mensaje && <p style={{ marginTop: '20px' }}>{mensaje}</p>}
    </div>
  )
}

export default App