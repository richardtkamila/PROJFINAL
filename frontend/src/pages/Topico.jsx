import { useParams } from "react-router-dom";

function Topico() {
  const { id } = useParams();

  return <h1>Tópico {id}</h1>;
}

export default Topico;