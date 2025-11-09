
import React from 'react';
import type { RouteResult, CityGraph } from '../types';
import { COLORS } from '../constants';
import { MapPinIcon, TruckIcon } from './Icons';

interface ResultsProps {
    routes: RouteResult[];
    graph: CityGraph;
}

const Results: React.FC<ResultsProps> = ({ routes, graph }) => {
    if (routes.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center h-full text-slate-400">
                <MapPinIcon />
                <p className="mt-4 font-semibold text-slate-600">Os resultados da otimização aparecerão aqui.</p>
                <p className="text-sm text-slate-500 mt-1">Selecione os pontos e clique em "Otimizar".</p>
            </div>
        );
    }

    const totalDistance = routes.reduce((sum, route) => sum + route.totalDistance, 0);
    const nodeMap = new Map(graph.nodes.map(node => [node.id, node.label]));
    
    return (
        <div className="flex flex-col h-full">
            <h2 className="text-2xl font-semibold mb-4 text-slate-700">Resultados da Otimização</h2>
            <div className="space-y-4 overflow-y-auto pr-2 flex-grow">
                {routes.map((route, index) => (
                    <div key={route.clusterId} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-bold flex items-center gap-2" style={{ color: COLORS[index % COLORS.length] }}>
                                <TruckIcon className="w-6 h-6"/>
                                Entregador {index + 1}
                            </h3>
                            <p className="text-sm text-slate-600 font-semibold">
                                {route.totalDistance} km
                            </p>
                        </div>
                       
                        <div className="mt-4 flow-root">
                           <ul className="-mb-8">
                            {route.route.map((nodeId, i) => (
                                <li key={i}>
                                    <div className="relative pb-8">
                                        {i !== route.route.length - 1 ? (
                                             <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true"></span>
                                        ) : null}
                                        <div className="relative flex items-center space-x-3">
                                            <div>
                                                <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-4 ring-slate-50 ${nodeId === 0 ? 'bg-slate-400' : 'bg-orange-500'}`}>
                                                    <span className="text-white font-bold text-xs">{i}</span>
                                                </span>
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium text-slate-800">{nodeMap.get(nodeId) || `Nó ${nodeId}`}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                           </ul>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t-2 border-slate-200 text-center">
                <h3 className="text-lg font-bold text-slate-700">Distância Total Combinada</h3>
                <p className="text-4xl font-extrabold text-orange-500">{totalDistance} km</p>
            </div>
        </div>
    );
};

export default Results;
