import { useState } from "react";
import { Tally3 } from "lucide-react";

const MainContent = () => {
    const [filter, setFilter] = useState("all");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const filterOptions = ["all", "price: low to high", "price: high to low"];

    return (
        <section className="xl:w-[55rem] lg:w-[55rem] sm:w-[40rem] xs:w-[20rem] p-5">
            <div className="mb-5">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                    <div className="relative mb-5 mt-5">
                        <button
                            type="button"
                            className="border px-4 py-2 rounded flex items-center"
                            aria-expanded={dropdownOpen}
                            aria-haspopup="menu"
                            onClick={() => setDropdownOpen((open) => !open)}
                        >
                            <Tally3 className="mr-2" />
                            {filter === "all"
                                ? "filter"
                                : filter.charAt(0).toUpperCase() + filter.slice(1)}
                        </button>
                        {dropdownOpen && (
                            <div className="absolute z-10 mt-2 rounded border bg-white shadow" role="menu">
                                {filterOptions.map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        role="menuitem"
                                        className="block w-full px-4 py-2 text-left capitalize hover:bg-gray-100"
                                        onClick={() => {
                                            setFilter(option);
                                            setDropdownOpen(false);
                                        }}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MainContent;
