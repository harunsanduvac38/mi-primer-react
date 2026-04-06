import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

import './style/App.css'
import Contador from './components/Contador'
import Interruptor from './components/Interruptor'
import ListaUsuarios from './components/ListaUsuarios'
import SaludoPersonal from './components/SaludoPersonal'
import PanelTarea from './components/PanelTarea'





const App = ({name, profesion, edad}) => {
    const [tareas, setTareas] = useState(() => {
      const guardadas = localStorage.getItem('mis_tareas');
      if(!guardadas) return [];
      const parsed = JSON.parse(guardadas);

      return parsed.map(t => ({
        ...t,
        completada: t.completada ?? false
      }));
});

    useEffect(() => {
      localStorage.setItem('mis_tareas', JSON.stringify(tareas));
      console.log("La lista de tarea ha cambiado")
    }, [tareas]);
    
    
    return(
      <>

            <div className="container">

              <nav className="nav-menu">
                <Link to="/">Inicio</Link>
                <Link to="/tareas">Tareas</Link>
                <Link to="/usuarios">Usuarios</Link>
              </nav>

              <SaludoPersonal name={name} profesion={profesion} edad={edad}/>

              <Routes>
                <Route path="/" element={ 
                  <div className="card">
                    <Interruptor />
                    <Contador />
                  </div>}/>
               

                <Route path="/tareas" element={
                  <div className="card">
                    <PanelTarea listaActual={tareas} modificaLista={setTareas}/>
                  </div>
                } />
                  

                <Route path="/usuarios" element={
                  <div className="card">
                    <ListaUsuarios />
                  </div>
                } />

                <Route path="*" element={
                    <h2>404  -  PÁGINA NO ENCONTRADA</h2>
                } />

              </Routes>
            </div>
        
        </>
    );
  }

export default App


