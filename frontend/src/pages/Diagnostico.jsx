import { useNavigate } from "react-router-dom";

function Diagnostico() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Diagnóstico</h1>

      <button onClick={() => navigate("/trilha")}>
        Finalizar diagnóstico
      </button>
    </div>
  );
}

export default Diagnostico;