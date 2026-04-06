import { useState, useEffect, useRef } from 'react'
import { FaTrashAlt, FaCheckCircle, FaPlus, FaRegCircle } from "react-icons/fa"
import '../style/PanelTarea.css'


const PanelTarea = ({listaActual, modificaLista}) => {
      
  const [textoInput, setTextoInput] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() =>{
    inputRef.current.focus();
  }, []);
  
  
  const manejarClick = () => {
    if(textoInput.trim() === "") {
      setError("No puedes añadir una tarea vacía");
      setTimeout(() => setError(""), 3000);
      return;
    }
    const nuevaTarea = {
        id: Date.now(), 
        texto: textoInput, 
        completada: false
    };
    modificaLista([...listaActual, nuevaTarea]);
    setTextoInput("");
    setError("");
  };

  const alternarTarea = (id) => {
    const nuevaLista = listaActual.map(t => 
        t.id === id ? {...t, completada: !t.completada } : t
    );
    modificaLista(nuevaLista);
  };

  const borrarTarea = (id) => {
    const nuevaLista = listaActual.filter(tarea => tarea.id !== id);
    modificaLista(nuevaLista);
  };
  
  const tareasFiltradas = listaActual.filter(t => 
    t.texto.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <div>
        <h1>Mis Tareas <FaCheckCircle/> </h1>
        <h3><span>
            <p>Total: {listaActual.length} | Completadas: {listaActual.filter(t => t.completada).length}</p>
          </span></h3>
          <input
            ref={inputRef}
            type="text"
            placeholder="Buscar..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="input-busqueda"
          />
        {tareasFiltradas.length === 0 ? (
          <p>No hay tareas...</p>
        ) : (
        
        <ul className="lista">
            {tareasFiltradas.map(t => (
                <li key={t.id} className={`item ${t.completada ? 'completed' : ''}`}>
                    <button className="btn-icon" onClick={() => alternarTarea(t.id)}>
                        {t.completada ?
                            <FaCheckCircle color="#2ecc71" size={20} /> :
                            <FaRegCircle color="#bdc3c7" size={20}/>
                        }
                    </button>
                    <span className={`task-text ${t.completada ? 'done' : ''}`}>
                        {t.texto}
                        </span>
                    <div className="actions">
                    <button onClick={() => borrarTarea(t.id)}>
                        <FaTrashAlt color="#e74c4c"/>
                    </button>
                    </div>
                </li>
            ))}
        </ul>
        )}
      </div>
      
      <div>
        <input
            type="text" 
            value={textoInput}
            placeholder="Escribe una tarea.."
            onChange = {(e) => setTextoInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && manejarClick()}
            />
          <button onClick={manejarClick}><FaPlus/> Añadir Tarea</button>
          {error && <p className="errorEmpty">{error}</p>}
      </div>
    


    </>
   
  );

};


export default PanelTarea