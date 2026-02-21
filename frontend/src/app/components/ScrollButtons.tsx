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
                className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-gray-700 text-white p-2 rounded-full shadow-lg hover:bg-gray-600 focus:outline-none"
                aria-label="Scroll left"
            >
                <FaChevronLeft className="w-5 h-5" />
            </button>
            <button
                onClick={() => scroll("right")}
                className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-gray-700 text-white p-2 rounded-full shadow-lg hover:bg-gray-600 focus:outline-none"
                aria-label="Scroll right"
            >
                <FaChevronRight className="w-5 h-5" />
            </button>
        </>
    );
};

export default ScrollButtons;
