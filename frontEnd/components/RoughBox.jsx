export function RoughRectangle({
    x = 0,
    y = 0,
    width = 300,
    height = 150,
    strokeWidth = 1.7
}) {
    return (
        <svg className="absolute inset-0 overflow-visible">
            {/* Main stroke */}
            <path
                d={`
                    M ${x + 5} ${y + 5}
                    L ${x + width - 10} ${y + 8}
                    L ${x + width - 8} ${y + height - 10}
                    L ${x + 8} ${y + height - 5}
                    Z
                `}
                fill="none"
                stroke="black"
                strokeWidth={strokeWidth}
            />

            {/* Secondary stroke */}
            <path
                d={`
                    M ${x + 7} ${y + 6}
                    L ${x + width - 12} ${y + 5}
                    L ${x + width - 6} ${y + height - 8}
                    L ${x + 6} ${y + height - 7}
                    Z
                `}
                fill="none"
                stroke="black"
                strokeWidth="1"
            />
        </svg>
    );
}