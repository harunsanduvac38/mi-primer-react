import { useState } from 'react'
import {useEffect} from 'react'




const ListaUsuarios = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    const [busqueda, setBusqueda] = useState("");

    const listaBuscada = usuarios.filter((t) => 
      t.name.toLowerCase().includes(busqueda.toLowerCase()) || t.username.toLowerCase().includes(busqueda.toLowerCase())
    );

    useEffect(() => {
      const obtenerUsuarios = async () => {
        try{
          const res = await fetch("https://jsonplaceholder.typicode.com/users");
          if(!res.ok) throw new Error("No se pudieron cargar los datos");
          const data = await res.json();
          setUsuarios(data);
        } catch(err) {
          setError(err.message);
        }finally {
          setCargando(false);
        }
      };
      obtenerUsuarios();
    }, []);


    if(cargando) return <p>Cargando usuarios...</p>;

    if(error) return <div className="error-box">Error: {error}</div>;

    return(
      <>
        <div className="card">
          <h2>Usuarios</h2>
          <input
          type="text"
          className="input-busqueda"
          value={busqueda}
          placeholder="Buscar Usuarios..."
          onChange={(e) => setBusqueda(e.target.value)}
          />
          {listaBuscada.length === 0 ? (
            <p>No hay usuarios!</p>
          ) : (
          <ul className="lista">
            {listaBuscada.map(u => (
              <li key={u.id} className="item">
                name: {u.name} - username: {u.username} - email: {u.email}
              </li>
            ))}
          </ul>
          )}
        </div>
      </>
    );
  };


  export default ListaUsuarios