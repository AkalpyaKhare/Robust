
import {
    createContext,
    useContext,
    useState,
} from "react";
import type { FC, ReactNode } from "react";

interface FilterContextType {
    searchQuery: string;
    setSearchQuery: (query: string) => void;

    selectedCategory: string;
    setSelectedCategory: (category: string) => void;

    minprice: number | undefined;
    setMinPrice: (price: number | undefined) => void;

    maxprice: number | undefined;
    setMaxPrice: (price: number | undefined) => void;

    keywords: string[];
    setKeywords: (keywords: string[]) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(
    undefined
);

export const FilterProvider: FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [selectedCategory, setSelectedCategory] = useState<string>("");

    const [minprice, setMinPrice] = useState<number | undefined>(undefined);
    const [maxprice, setMaxPrice] = useState<number | undefined>(undefined);

    const [keywords, setKeywords] = useState<string[]>([]);

    return (
        <FilterContext.Provider
            value={{
                searchQuery,    
                setSearchQuery,
                selectedCategory,
                setSelectedCategory,
                minprice,
                setMinPrice,
                maxprice,
                setMaxPrice,
                keywords,
                setKeywords,
            }}
        >
            {children}
        </FilterContext.Provider>
    );
};

export const useFilter = () => {
    const context = useContext(FilterContext);

    if (context === undefined) {
        throw new Error("useFilter must be used within a FilterProvider");
    }

    return context;
};
