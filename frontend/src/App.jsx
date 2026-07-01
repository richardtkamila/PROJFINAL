import { useState } from "react";
import axios from "axios";
import "./App.css";
import { Routes, Route } from "react-router-dom";

import Entrada from "./pages/Entrada.jsx";
import Diagnostico from "./pages/Diagnostico.jsx";
import Trilha from "./pages/Trilha.jsx";
import Topico from "./pages/Topico.jsx";
import Painel from "./pages/Painel.jsx";

function App() {
  const [equipamento, setEquipamento] = useState("");
  const [sintoma, setSintoma] = useState("");
  const [resultado, setResultado] = useState("");

  async function enviar() {
    const res = await axios.post("http://localhost:3001/triagem", {
      equipamento,
      sintoma,
    });

    setResultado(res.data.resposta);
  }

  return (
   <div>
    <h1>Assistente Técnico</h1>

      <select onChange={(e) => setEquipamento(e.target.value)}>
        <option value="">Selecione</option>
        <option>Motor</option>
        <option>CLP</option>
      </select>

      <br /><br />

      <textarea onChange={(e) => setSintoma(e.target.value)} />

      <br /><br />

      <button onClick={enviar}>Gerar Triagem</button>

      <pre>{resultado}</pre> 
    <Routes>
      <Route path="/" element={<Entrada />} />
      <Route path="/diagnostico" element={<Diagnostico />} />
      <Route path="/trilha" element={<Trilha />} />
      <Route path="/topico/:id" element={<Topico />} />
      <Route path="/painel" element={<Painel />} />
    </Routes>
   </div>
    
  );
}

export default App;