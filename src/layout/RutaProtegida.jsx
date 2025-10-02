import React from 'react'
import useAuth from '../hooks/useAuth'
import { Outlet } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'


const RutaProtegida = () => {

const {auth, cargando} = useAuth() //Lo que hace es simplemente llamar a useContext(AuthContext) y devolver todo lo que el context provee ({ auth, setAuth }).


if (cargando) return 'cargando.....'

  return (
    <>

    <Header/>

            {auth?._id ? (
                <main className='container mx-auto mt-10'>
                    <Outlet/>
                </main> ): <Navigate to="/" />}

    <Footer/>
    </>
  
  )
}

export default RutaProtegida