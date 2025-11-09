
import { GoogleGenAI, Type } from "@google/genai";
import type { CityGraph, Delivery, RouteResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            clusterId: { type: Type.NUMBER },
            deliveries: {
                type: Type.ARRAY,
                items: { type: Type.NUMBER }
            },
            route: {
                type: Type.ARRAY,
                items: { type: Type.NUMBER }
            },
            totalDistance: { type: Type.NUMBER }
        },
        required: ["clusterId", "deliveries", "route", "totalDistance"]
    }
};

const createPrompt = (graph: CityGraph, deliveries: Delivery[], numDrivers: number): string => {
    const graphString = JSON.stringify(graph, null, 2);
    const deliveryNodeIds = deliveries.map(d => d.nodeId);
    
    return `
      Você é um especialista em otimização de logística e rotas. Sua tarefa é resolver um problema de roteamento de veículos para a empresa de delivery "Sabor Express".

      **Contexto:**
      - A cidade é representada por um grafo onde os nós são bairros/locais e as arestas são ruas com pesos (distâncias).
      - O ponto de partida e retorno de todas as rotas é o "Depósito", que corresponde ao nó de ID 0.
      - Temos ${numDrivers} entregadores disponíveis.
      - Temos uma lista de entregas a serem feitas nos seguintes IDs de nós: ${deliveryNodeIds.join(', ')}.

      **Sua Missão:**
      1.  **Agrupamento (Clustering):** Primeiro, use um algoritmo de clustering (como K-Means) para agrupar os pontos de entrega em ${numDrivers} clusters. O objetivo é agrupar geograficamente as entregas mais próximas para atribuir a cada entregador.
      2.  **Otimização de Rota (TSP):** Para cada cluster, encontre a rota mais curta que começa no Depósito (nó 0), visita TODOS os pontos de entrega daquele cluster em uma ordem otimizada, e retorna ao Depósito. Este é um Problema do Caixeiro Viajante (TSP). Use uma heurística eficiente (como o vizinho mais próximo) para encontrar uma boa solução.
      3.  **Cálculo da Distância:** Calcule a distância total percorrida para cada rota otimizada.

      **Dados de Entrada:**
      - **Grafo da Cidade:** ${graphString}
      - **IDs dos Nós de Entrega:** ${JSON.stringify(deliveryNodeIds)}
      - **Número de Entregadores/Clusters:** ${numDrivers}

      **Formato da Saída:**
      Responda estritamente com um objeto JSON que corresponda ao esquema fornecido. O JSON deve ser um array, onde cada objeto representa a rota de um entregador.

      **Exemplo de Objeto de Rota para um Entregador:**
      {
        "clusterId": 1,
        "deliveries": [5, 10], // IDs dos nós neste cluster
        "route": [0, 6, 5, 10, 0], // Sequência de nós na rota otimizada, começando e terminando em 0
        "totalDistance": 55
      }

      Analise os dados e forneça a solução otimizada.
    `;
};


export const optimizeRoutes = async (graph: CityGraph, deliveries: Delivery[], numDrivers: number): Promise<RouteResult[]> => {
    const prompt = createPrompt(graph, deliveries, numDrivers);

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
            temperature: 0.2,
        },
    });

    try {
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        if (!Array.isArray(result)) {
            throw new Error("A resposta da IA não é um array.");
        }
        
        // Validação simples do resultado
        result.forEach(route => {
            if (typeof route.clusterId !== 'number' || !Array.isArray(route.route)) {
                throw new Error("Formato de rota inválido na resposta da IA.");
            }
        });

        return result as RouteResult[];

    } catch (e) {
        console.error("Erro ao parsear JSON da IA:", e);
        console.error("Resposta recebida:", response.text);
        throw new Error("Falha ao processar a resposta da IA.");
    }
};