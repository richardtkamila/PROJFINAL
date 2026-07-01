import { createContext, useContext, useState } from "react";

const EstudanteContext = createContext();

export function EstudanteProvider({ children }) {
  const [estudante, setEstudante] = useState(null);
  const [progresso, setProgresso] = useState([]);

  return (
    <EstudanteContext.Provider
      value={{ estudante, setEstudante, progresso, setProgresso }}
    >
      {children}
    </EstudanteContext.Provider>
  );
}

export function useEstudante() {
  return useContext(EstudanteContext);
}