import clienteAxios from "../config/axios"; // ya no hace falta 
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom"
import Alerta from "../components/Alerta";


const ConfirmarCuenta = () => {
const [cuentaConfirmada, setCuentaConfirmada] = useState(false);
const [cargando, setCargando]  = useState(true)  
const params = useParams();
const {id} = params;
const [alerta, setAlerta] = useState({})

useEffect( () =>{
    const confirmarCuenta = async () => {

      try {

        const url = `/veterinarios/confirmar/${id}`
        const {data}  = await clienteAxios(url)  // data sera lo que nos responde axios   sin metodo es get por default 
       
      setCuentaConfirmada(true) 
      setAlerta({msg: data.msg , error: false})

      }catch(error){
       setAlerta({msg: error.response.data.msg , error: true})
      }

      setCargando(false)
    } 
    confirmarCuenta()
}, [])



  return (
    <>
    
            <div>
                <h1 className='text-indigo-600 font-black text-6xl '>Confirma tu cuenta y Comienza a Administrar tus <span className='text-black'>Pacientes</span></h1>
            </div>

            <div className='mt-20 md:mt-5 shadow px-5 py-10 rounded-xl bg-white'>
                
              {!cargando && < Alerta
                
                alerta={alerta} 
                
                />}

              {cuentaConfirmada && <Link className='block text-center my-5  text-gray-500' to="/">Iniciar Sesión</Link> }
              



            </div>


    </>
  )
}

export default ConfirmarCuenta