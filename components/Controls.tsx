
import React from 'react';
import { TrashIcon, SparklesIcon, PlusIcon } from './Icons';

interface ControlsProps {
    numDrivers: number;
    setNumDrivers: (value: number) => void;
    onOptimize: () => void;
    onClear: () => void;
    onAddRandom: (count: number) => void;
    isLoading: boolean;
    hasDeliveries: boolean;
}

const Controls: React.FC<ControlsProps> = ({ numDrivers, setNumDrivers, onOptimize, onClear, onAddRandom, isLoading, hasDeliveries }) => {
    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4 text-slate-700">Controles</h2>
            
            <div className="space-y-6">
                <div>
                    <label htmlFor="drivers" className="block mb-2 text-sm font-medium text-slate-600">Número de Entregadores:</label>
                    <div className="flex items-center gap-4">
                        <input
                            type="range"
                            id="drivers"
                            min="1"
                            max="5"
                            value={numDrivers}
                            onChange={(e) => setNumDrivers(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:bg-orange-500 [&::-moz-range-thumb]:bg-orange-500"
                            disabled={isLoading}
                        />
                        <span className="text-lg font-bold text-orange-500 w-8 text-center">{numDrivers}</span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={() => onAddRandom(5)}
                        disabled={isLoading}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <PlusIcon />
                        5 Aleatórias
                    </button>
                    <button
                        onClick={onClear}
                        disabled={isLoading || !hasDeliveries}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <TrashIcon />
                        Limpar
                    </button>
                </div>

                <button
                    onClick={onOptimize}
                    disabled={isLoading || !hasDeliveries}
                    className="w-full flex items-center justify-center gap-3 px-6 py-3 text-base font-semibold text-white bg-orange-500 rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
                >
                    <SparklesIcon />
                    Otimizar Rotas
                </button>
            </div>
        </div>
    );
};

export default Controls;
