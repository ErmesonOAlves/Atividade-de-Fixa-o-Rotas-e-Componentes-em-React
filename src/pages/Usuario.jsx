import { useParams } from "react-router-dom";

const Usuario = () => {
    const {id} = useParams
    return (<>
        <h1>Perfil usuario {id}</h1>
    
    </>);
}
 
export default Usuario;