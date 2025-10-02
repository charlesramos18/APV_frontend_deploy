import { createContext, useState, useEffect } from "react";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";

const PacientesContext = createContext()


export const PacientesProvider = ({ children }) => {

    const [pacientes, setPacientes] = useState([]) // sera un array de pacientes porque tendremos muchos 
    const [paciente, setPaciente] = useState({})
    const {auth} =  useAuth();

    useEffect(() => {

        const obtenerPacientes = async () => {
            try {
                const token = localStorage.getItem('token')
                if (!token) return;

                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`

                    }
                }
                const { data } = await clienteAxios('/pacientes', config)
                setPacientes(data);

            } catch (error) {
                console.log(error);
            }
        }

        obtenerPacientes()

    }, [auth])

    const guardarPaciente = async (paciente) => {

        const token = localStorage.getItem('token');
        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`

            }
        }

        if (paciente.id) {
            try {

                const { data } = await clienteAxios.put(`/pacientes/${paciente.id}`, paciente, config);
                // Recorremos todos los pacientes y reemplazamos solo el que coincide con el id editado
                const pacientesActualizado = pacientes.map(pacienteState => pacienteState._id === data._id ? data : pacienteState)

                setPacientes(pacientesActualizado)

            } catch (error) {
                console.log(error);
            }
        } else {
            try {

                const { data } = await clienteAxios.post('/pacientes', paciente, config);
                // Desestructuramos `data` para separar las propiedades que no necesitamos usar directamente 
                // (createAt, updatedAt, __v) y usamos `...pacienteAlmacenado` para guardar el resto de propiedades 
                // en un nuevo objeto que sí trabajaremos en la aplicación.
                const { createdAT, updatedAt, __V, ...pacienteAlmacenado } = data

                setPacientes([pacienteAlmacenado, ...pacientes]) // Creamos una copia del array original pacientes y añadimos el nuevo paciente al principio



            } catch (error) {
                console.log(error.response.data.msg);

            }
        }
    }


    const setEdicion = (paciente) => {
        setPaciente(paciente)
    }


    const eliminarPaciente = async id => {
        const confirmar = confirm('¿confirmas que deseas eliminar?')
        if (confirmar) {
            try {

                const token = localStorage.getItem('token')
                if (!token) return;

                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`

                    }
                }

                    const {data} = await clienteAxios.delete(`/pacientes/${id}`, config)
                    const pacientesActualizado = pacientes.filter( pacientesState => pacientesState._id !== id)
                    setPacientes(pacientesActualizado)
            } catch (error) {
                console.log(error);
            }
        }
    }

    return (



        <PacientesContext.Provider
            value={{ //prop abligatorio
                pacientes,
                guardarPaciente,
                setEdicion,
                paciente,
                eliminarPaciente
            }}
        >
            {children}
        </PacientesContext.Provider>


    )

}



export default PacientesContext;