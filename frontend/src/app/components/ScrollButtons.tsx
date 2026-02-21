"use client";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface ScrollButtonsProps {
    scrollContainerId: string;
    scrollAmount?: number;
}

const ScrollButtons: React.FC<ScrollButtonsProps> = ({
    scrollContainerId,
    scrollAmount = 300,
}) => {
    const scroll = (direction: "left" | "right") => {
        const container = document.getElementById(scrollContainerId);
        if (container) {
            const amount = direction === "left" ? -scrollAmount : scrollAmount;
            container.scrollBy({ left: amount, behavior: "smooth" });
        }
    };

    return (
        <>
            <button
                onClick={() => scroll("left")}
                className="absolute top-1/2 left-1 sm:left-0 transform -translate-y-1/2 bg-gray-700/80 hover:bg-gray-600 text-white p-1.5 sm:p-2 rounded-full shadow-lg focus:outline-none transition-colors"
                aria-label="Scroll left"
            >
                <FaChevronLeft className="w-3 h-3 sm:w-5 sm:h-5" />
            </button>
            <button
                onClick={() => scroll("right")}
                className="absolute top-1/2 right-1 sm:right-0 transform -translate-y-1/2 bg-gray-700/80 hover:bg-gray-600 text-white p-1.5 sm:p-2 rounded-full shadow-lg focus:outline-none transition-colors"
                aria-label="Scroll right"
            >
                <FaChevronRight className="w-3 h-3 sm:w-5 sm:h-5" />
            </button>
        </>
    );
};

export default ScrollButtons;
