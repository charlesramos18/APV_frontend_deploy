 import {useState, useEffect, createContext} from 'react'
 import clienteAxios from '../config/axios';

// Create the context
 const AuthContext = createContext(); // contiene ciertas funciones par ahabilitar context api

 // Create the provider component tiene la sintaxis de un componente
 const AuthProvider = ({children}) => {  

//equal to const AuthProvider = (props) => {  const {childrens} = props

    // definir el estate que va a estar disponible globalmente


    const [auth, setAuth] = useState({})
    const [cargando, setCargando] = useState(true)

    useEffect(()=>{

        const autenticarUsuario = async ()=>{
        const token = localStorage.getItem('token')
         if(!token){
            setCargando(false)
            return
         }

         const config = {
            headers: {
                 "Content-Type": "application/json", 
                 Authorization: `Bearer ${token}`

            }
         }

         try {

            const {data} = await clienteAxios('/veterinarios/perfil', config)
            setAuth(data)
            
         } catch (error) {
            console.log(error.error.data.msg);
            setAuth({})
         }

         setCargando(false)
        }

        autenticarUsuario()
    },[])


    const cerrarSesion = ()=>{
      localStorage.removeItem('token')
      setAuth({})
    }


    const actualizarPerfil = async datos =>{
         const token = localStorage.getItem('token')
         if(!token){
            setCargando(false)
            return
         }
         const config = {
            headers: {
                 "Content-Type": "application/json", 
                 Authorization: `Bearer ${token}`

            }
         }

         try {

         const  {data} =  await clienteAxios.put(`/veterinarios/perfil/${datos._id}`, datos, config )  
         

            return {
               msg: 'Almacenado correctamente',
               error:false
            }
         } catch (error) {
          return {
            msg: error.response.data.msg,
            error: true
          }
         }
    }

    const guardarPassword = async (datos)=>{
        const token = localStorage.getItem('token')
         if(!token){
            setCargando(false)
            return
         }

         const config = {
            headers: {
                 "Content-Type": "application/json", 
                 Authorization: `Bearer ${token}`

            }
         }

         try {

            const url = '/veterinarios/actualizar-password'
            const {data} = await clienteAxios.put(url, datos, config)
            return {
               msg: data.msg
            }
  
         } catch (error) {
            return {
              msg:error.response.data.msg,
              error:true
            };
         }

    }

    return(   //retorna el context 

        <AuthContext.Provider
            value={{
                auth,
                setAuth,
                cargando,
                cerrarSesion,
                actualizarPerfil,
                guardarPassword
            }}
            >
            
            {children}
        </AuthContext.Provider>
    )

 }

 export {
    AuthProvider
 }

 export default AuthContext; // nos permite importarlo como nos de la gana porque es el default que viene desde este archvio sin llaves