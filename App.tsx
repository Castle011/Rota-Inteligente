
import React, { useState, useCallback, useMemo } from 'react';

import type { Delivery, RouteResult } from './types';
import { CITY_GRAPH } from './constants';
import { optimizeRoutes } from './services/geminiService';

import Map from './components/Map';
import Controls from './components/Controls';
import Results from './components/Results';
import { LoadingIcon } from './components/Icons';

const App: React.FC = () => {
    const [deliveries, setDeliveries] = useState<Delivery[]>([]);
    const [numDrivers, setNumDrivers] = useState<number>(2);
    const [routes, setRoutes] = useState<RouteResult[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleNodeClick = useCallback((nodeId: number) => {
        setDeliveries(prev => {
            const isSelected = prev.some(d => d.nodeId === nodeId);
            if (isSelected) {
                return prev.filter(d => d.nodeId !== nodeId);
            } else {
                return [...prev, { id: `delivery-${Date.now()}-${nodeId}`, nodeId: nodeId }];
            }
        });
        setRoutes([]);
    }, []);

    const handleOptimize = useCallback(async () => {
        if (deliveries.length === 0) {
            setError("Por favor, selecione pelo menos um ponto de entrega.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setRoutes([]);

        try {
            const result = await optimizeRoutes(CITY_GRAPH, deliveries, numDrivers);
            setRoutes(result);
        } catch (err) {
            console.error(err);
            setError("Ocorreu um erro ao otimizar as rotas. A IA pode ter retornado um formato inesperado. Tente novamente.");
        } finally {
            setIsLoading(false);
        }
    }, [deliveries, numDrivers]);

    const handleClear = useCallback(() => {
        setDeliveries([]);
        setRoutes([]);
        setError(null);
    }, []);

    const addRandomDeliveries = useCallback((count: number) => {
        const availableNodes = CITY_GRAPH.nodes.filter(n => n.id !== 0); // Exclude depot
        const shuffled = availableNodes.sort(() => 0.5 - Math.random());
        const selectedNodes = shuffled.slice(0, Math.min(count, availableNodes.length));

        const newDeliveries = selectedNodes.map(node => ({
            id: `delivery-${Date.now()}-${node.id}`,
            nodeId: node.id
        }));
        
        setDeliveries(newDeliveries);
        setRoutes([]);
    }, []);
    
    const deliveryNodeIds = useMemo(() => new Set(deliveries.map(d => d.nodeId)), [deliveries]);

    return (
        <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
                    Rota Inteligente <span className="text-orange-500">Sabor Express</span>
                </h1>
                <p className="text-lg text-slate-500 mt-2">Otimização de Entregas com Algoritmos de IA</p>
            </header>

            <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                <main className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col">
                    <h2 className="text-2xl font-semibold mb-1 text-slate-700">Mapa da Cidade</h2>
                    <p className="text-slate-500 mb-4">Clique nos pontos para adicionar ou remover um local de entrega.</p>
                    <div className="flex-grow flex items-center justify-center min-h-[300px] sm:min-h-[400px] lg:min-h-0 bg-slate-50 rounded-lg overflow-hidden">
                         <Map
                            graph={CITY_GRAPH}
                            deliveries={deliveryNodeIds}
                            routes={routes}
                            onNodeClick={handleNodeClick}
                        />
                    </div>
                </main>

                <aside className="flex flex-col space-y-6">
                    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
                        <Controls
                            numDrivers={numDrivers}
                            setNumDrivers={setNumDrivers}
                            onOptimize={handleOptimize}
                            onClear={handleClear}
                            onAddRandom={addRandomDeliveries}
                            isLoading={isLoading}
                            hasDeliveries={deliveries.length > 0}
                        />
                    </div>
                    
                    <div className="flex-grow bg-white rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col">
                        {isLoading && (
                            <div className="flex flex-col items-center justify-center text-center h-full">
                                <LoadingIcon />
                                <p className="mt-4 text-lg font-semibold text-orange-500">Otimizando rotas com a IA...</p>
                                <p className="text-sm text-slate-500 mt-1">Isso pode levar alguns segundos.</p>
                            </div>
                        )}
                        
                        {error && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg my-auto" role="alert">
                                <strong className="font-bold">Erro: </strong>
                                <span className="block sm:inline">{error}</span>
                            </div>
                        )}

                        {!isLoading && <Results routes={routes} graph={CITY_GRAPH} />}
                    </div>
                </aside>
            </div>
             <footer className="text-center text-slate-400 mt-8 text-sm">
                <p>Desenvolvido como um estudo de caso para a disciplina de Fundamentos de Inteligência Artificial.</p>
            </footer>
        </div>
    );
};

export default App;
