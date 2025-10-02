import { useContext } from "react";
import AuthContext from "../context/AuthProvider";

const useAuth = ()=> { //accederemos a el contenido del provider a traves de esta funcion ose este es un hook que podemos usar para hacer eso como useState UseEffect 

   
    return useContext(AuthContext);     //usecontext()  resive un conetex el que decidimo que a su vez tiene un provided que le da acceso a lo que este envuelto en nuestr app


}

export default useAuth;
 