
import React, { useMemo, useEffect, useState } from 'react';
import type { CityGraph, RouteResult } from '../types';
import { COLORS } from '../constants';
import { HomeIcon } from './Icons';

interface MapProps {
    graph: CityGraph;
    deliveries: Set<number>;
    routes: RouteResult[];
    onNodeClick: (nodeId: number) => void;
}

const Map: React.FC<MapProps> = ({ graph, deliveries, routes, onNodeClick }) => {
    const { nodes, edges } = graph;
    const [animatedRoutes, setAnimatedRoutes] = useState<RouteResult[]>([]);

    useEffect(() => {
        // Trigger animation when routes change
        if (routes.length > 0) {
            setAnimatedRoutes(routes);
        } else {
            setAnimatedRoutes([]);
        }
    }, [routes]);
    
    const getNodeColor = (nodeId: number): string => {
        const routeIndex = routes.findIndex(r => r.deliveries.includes(nodeId));
        if (routeIndex !== -1) {
            return COLORS[routeIndex % COLORS.length];
        }
        if (deliveries.has(nodeId)) {
            return '#F59E0B'; // Amber-500 for selected
        }
        return '#64748B'; // Slate-500 for unselected
    };

    return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Render Edges */}
            {edges.map((edge, index) => {
                const fromNode = nodes.find(n => n.id === edge.from);
                const toNode = nodes.find(n => n.id === edge.to);
                if (!fromNode || !toNode) return null;
                return (
                    <line
                        key={`edge-${index}`}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="#CBD5E1" // Slate-300
                        strokeWidth="0.5"
                    />
                );
            })}

            {/* Render Animated Route Paths */}
            {animatedRoutes.map((route, i) =>
                route.route.slice(0, -1).map((nodeId, j) => {
                    const fromNode = nodes.find(n => n.id === nodeId);
                    const toNode = nodes.find(n => n.id === route.route[j + 1]);
                    if (!fromNode || !toNode) return null;
                    return (
                        <line
                            key={`route-path-${i}-${j}`}
                            className="route-path-animated"
                            style={{ animationDelay: `${(i * 0.5) + (j * 0.2)}s` }}
                            x1={fromNode.x}
                            y1={fromNode.y}
                            x2={toNode.x}
                            y2={toNode.y}
                            stroke={COLORS[i % COLORS.length]}
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                    );
                })
            )}

            {/* Render Nodes */}
            {nodes.map(node => {
                if (node.id === 0) return null; // Depot is rendered separately
                const color = getNodeColor(node.id);
                const isDelivery = deliveries.has(node.id);

                return (
                    <g key={node.id} className="cursor-pointer group" onClick={() => onNodeClick(node.id)}>
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r={isDelivery ? 2.5 : 2}
                            fill={color}
                            stroke="#f1f5f9" // slate-100, map background
                            strokeWidth="0.8"
                            className="transition-all duration-200 group-hover:r-3"
                        />
                        <text
                            x={node.x}
                            y={node.y - 4}
                            textAnchor="middle"
                            fontSize="3"
                            className="fill-slate-600 font-semibold pointer-events-none group-hover:fill-slate-900 transition-colors"
                        >
                            {node.label}
                        </text>
                    </g>
                );
            })}

             {/* Render Depot */}
             {(() => {
                const depot = nodes.find(n => n.id === 0);
                if (!depot) return null;
                return (
                    <g className="cursor-pointer group" onClick={() => onNodeClick(depot.id)}>
                       <circle cx={depot.x} cy={depot.y} r="4" fill="#fff" className="opacity-50" />
                       <HomeIcon x={depot.x - 2.5} y={depot.y - 2.5} width={5} height={5} className="fill-slate-700 group-hover:fill-orange-500 transition-colors" />
                         <text
                            x={depot.x}
                            y={depot.y + 6}
                            textAnchor="middle"
                            fontSize="3"
                            className="fill-slate-600 font-bold pointer-events-none"
                        >
                            {depot.label}
                        </text>
                    </g>
                );
             })()}

        </svg>
    );
};

export default Map;
