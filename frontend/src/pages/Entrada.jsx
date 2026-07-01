import { Link, useNavigate } from "react-router-dom";

function Entrada() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Entrada</h1>

      <Link to="/diagnostico">Diagnóstico</Link>

      <br />

      <button onClick={() => navigate("/trilha")}>
        Ir para Trilha
      </button>
    </div>
  );
}

export default Entrada;