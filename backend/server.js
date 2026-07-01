import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';
import cors from 'cors'

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

// rota que o React chama
app.post("/triagem", async (req, res) => {
    try {
  const { equipamento, sintoma } = req.body;

  const prompt = `
PASSO 1:
Desligue o ${equipamento} com segurança.

PASSO 2:
Verifique visualmente o problema: ${sintoma}

PASSO 3:
Registre a falha e acione manutenção.

ALERTA:
Se persistir, acione engenharia imediatamente.
`;

const model = genAI.getGenerativeModel({    
    model: "gemini-3.1-flash-lite"
  });

  const result = await model.generateContent(prompt);

  const resposta = result.response.text();
  

  res.json({ resposta });

} catch (error) {
  res.status(500).json({
    erro: "Erro ao gerar protocolo."
  });
}

});

// servidor rodando na porta 3001
app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});