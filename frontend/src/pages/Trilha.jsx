import { useEffect } from "react";
import { Link } from "react-router-dom";


import api from "../data/api.js";
import { useEstudante } from "../context/EstudanteContext.jsx";


function Trilha() {
 const { estudante, setEstudante } = useEstudante();


 useEffect(() => {
   async function carregarTrilhas() {
     const resposta = await api.get("/trilhas");
     setEstudante(resposta.data);
   }


   carregarTrilhas();
 }, []);


 return (
   <div>
     <h1>Trilha</h1>


     <pre>
       {JSON.stringify(estudante, null, 2)}
     </pre>


     <Link to="/topico/1">
       Tópico 1
     </Link>
   </div>
 );
}


export default Trilha;
