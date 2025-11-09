
export interface Node {
    id: number;
    label: string;
    x: number;
    y: number;
}

export interface Edge {
    from: number;
    to: number;
    weight: number;
}

export interface CityGraph {
    nodes: Node[];
    edges: Edge[];
}

export interface Delivery {
    id: string;
    nodeId: number;
}

export interface RouteResult {
    clusterId: number;
    deliveries: number[];
    route: number[];
    totalDistance: number;
}
