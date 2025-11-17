import { useState, createContext } from "react";



export const FilterContext = createContext('all');

interface FilterProviderProps {
    children: React.ReactNode
}


export function FilterProvider({children}: FilterProviderProps) {
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    const value = { filter, setFilter };

    return (
        <FilterContext.Provider value={value}>
            {children}
        </FilterContext.Provider>
    );
}
