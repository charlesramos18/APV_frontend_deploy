import { useState } from "react"
import Formulario from "../components/Formulario"
import ListadoPacientes  from "../components/ListadoPacientes"


const AdministrarPacientes = () => {
const [mostrarFormulario, setMostrarFormulario] = useState(false)


  return (
   
    <div className="flex flex-col md:flex-row">
            <button type="button"
            className="bg-indigo-600 text-white font-bold uppercase mx-10 p-3 rounded-md mb-10 md:hidden"
            onClick={()=> setMostrarFormulario(!mostrarFormulario)}// en este caso se hace un callback en lugar de un handle because se le esta pasando un argumento !mostrarFormulario es equivalente a decir lo contarrio
            >{mostrarFormulario ? 'Ocultar Formulario' :  'Mostrar formulario'} </button>
        <div className={`${mostrarFormulario ? 'block' : 'hidden' } md:block md:w-1/2 lg:w-2/5`}>
            <Formulario/>
        </div>

        <div className="md:w-1/2 lg:w-3/5">
            <ListadoPacientes/> 
        </div>

    </div>

  )
}

export default AdministrarPacientes