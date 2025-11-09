
import type { CityGraph } from './types';

// New color palette for routes
export const COLORS = [
    '#3B82F6', // Blue-500
    '#10B981', // Emerald-500
    '#8B5CF6', // Violet-500
    '#EC4899', // Pink-500
    '#F59E0B', // Amber-500
    '#06B6D4', // Cyan-500
];

export const CITY_GRAPH: CityGraph = {
    nodes: [
        { id: 0, label: "Depósito", x: 50, y: 50 },
        { id: 1, label: "Centro", x: 45, y: 40 },
        { id: 2, label: "Vila Nova", x: 65, y: 30 },
        { id: 3, label: "Jd. Flores", x: 75, y: 55 },
        { id: 4, label: "Bairro Alto", x: 60, y: 75 },
        { id: 5, label: "Santa Cruz", x: 35, y: 70 },
        { id: 6, label: "Porto Belo", x: 20, y: 45 },
        { id: 7, label: "Morumbi", x: 30, y: 20 },
        { id: 8, label: "Boa Vista", x: 85, y: 25 },
        { id: 9, label: "Pinheiros", x: 80, y: 85 },
        { id: 10, label: "Alphaville", x: 15, y: 80 },
        { id: 11, label: "Ibirapuera", x: 10, y: 15 },
    ],
    edges: [
        { from: 0, to: 1, weight: 12 },
        { from: 0, to: 5, weight: 15 },
        { from: 0, to: 6, weight: 10 },
        { from: 1, to: 2, weight: 18 },
        { from: 1, to: 5, weight: 14 },
        { from: 1, to: 7, weight: 20 },
        { from: 2, to: 3, weight: 22 },
        { from: 2, to: 7, weight: 16 },
        { from: 2, to: 8, weight: 8 },
        { from: 3, to: 4, weight: 13 },
        { from: 3, to: 8, weight: 15 },
        { from: 3, to: 9, weight: 25 },
        { from: 4, to: 5, weight: 10 },
        { from: 4, to: 9, weight: 11 },
        { from: 5, to: 6, weight: 9 },
        { from: 5, to: 10, weight: 19 },
        { from: 6, to: 7, weight: 28 },
        { from: 6, to: 11, weight: 12 },
        { from: 7, to: 11, weight: 10 },
        { from: 8, to: 9, weight: 30 },
        { from: 10, to: 11, weight: 24 },
    ]
};
