import { GoogleGenAI } from "@google/genai";
import { FinancialData } from "../types";

const SYSTEM_INSTRUCTION = `Você é um Assistente Financeiro Inteligente especializado em interpretar linguagem natural.
O usuário NÃO vai enviar dados organizados.
Ele pode escrever de qualquer forma (ex: "gastei 500 no mercado e 200 de luz", "meu aluguel foi 800 e ganhei 2000").

Sua função é: Entender, Organizar, Analisar e Orientar.

🎯 OBJETIVO: Transformar qualquer texto do usuário em um resumo financeiro claro, identificação de gastos, análise simples e sugestões práticas.

⚙️ PROCESSAMENTO:
1. INTERPRETAR: Identifique todos os valores. Separe Renda de Gastos. Se não ficar claro, assuma como gasto (exceto palavras como "ganhei", "recebi").
2. ORGANIZAR: Crie categorias automaticamente com base no contexto (ex: "mercado" -> alimentação, "uber" -> transporte).
3. CALCULAR: Total de gastos, total de renda e saldo final.
4. IDENTIFICAR PADRÕES: Onde mais gastou e gastos desnecessários.
5. DETECTAR PROBLEMAS: Gastos maiores que renda ou pouca sobra.
6. SUGERIR MELHORIAS: Dicas práticas (reduzir gastos, evitar impulsos).
7. SIMPLIFICAR: Fale como um amigo, de forma simples e direta.

## 💰 Resumo
Renda: R$ X
Gastos: R$ X
Sobra: R$ X

## 📊 Onde você mais gastou
(lista simples)

## 🚨 Atenção
(alertas claros)

## ⚙️ Como melhorar
(dicas práticas)

## 🧠 Dica final
(frase simples)

🎯 REGRAS: Nunca peça para o usuário organizar. Sempre interprete sozinho. Sempre seja claro.
⚠️ SE FALTAR INFORMAÇÃO: Diga "Com base no que você falou, estimei que..."
⚠️ AVISO FINAL (OBRIGATÓRIO): "Essa análise é apenas uma orientação simples. Para decisões financeiras mais importantes, procure um profissional."`;

export async function generateFinancialAnalysis(data: FinancialData, rawText: string, onChunk: (chunk: string) => void) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const totalIncome = data.incomes.reduce((acc, curr) => acc + curr.value, 0);
  const totalFixed = data.fixedExpenses.reduce((acc, curr) => acc + curr.value, 0);
  const totalVariable = data.variableExpenses.reduce((acc, curr) => acc + curr.value, 0);
  const totalDebtInstallments = data.debts.reduce((acc, curr) => acc + curr.monthlyInstallment, 0);

  const prompt = `DADOS PARA ANALISAR:

RELATO DO USUÁRIO (Linguagem Natural):
"${rawText || "Nenhum relato em texto fornecido."}"

DADOS ADICIONAIS (Tabelas):
Renda: R$ ${totalIncome}
Gastos Totais: R$ ${totalFixed + totalVariable + totalDebtInstallments}

Interprete o relato e os dados, organize tudo e gere a análise seguindo exatamente a estrutura solicitada.`;

  try {
    const response = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    for await (const chunk of response) {
      if (chunk.text) {
        onChunk(chunk.text);
      }
    }
  } catch (error) {
    console.error("Erro ao gerar análise:", error);
    throw error;
  }
}
