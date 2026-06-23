export function RoughRectangle({ strokeWidth = .7 , className = "", children }) {
    return (
        <div className={`relative inline-block ${className}`}>
            {/* 1. We use a fixed viewBox (0 0 100 100) as a coordinate system */}
            {/* 2. preserveAspectRatio="none" stretches the path to match the content */}
            <svg 
                className="absolute inset-0 w-full h-full -z-10" 
                viewBox="0 0 100 100" 
                preserveAspectRatio="none"
            >
                <path
                    // Use percentages (%) to draw relative to the 100x100 viewBox
                    d="M 2 2 L 98 3 L 97 97 L 3 98 Z"
                    fill="none"
                    stroke="black"
                    strokeWidth={strokeWidth}
                />
                
                <path
                    d="M 4 3 L 95 2 L 98 95 L 2 94 Z"
                    fill="none"
                    stroke="black"
                    strokeWidth=".8"
                />
            </svg>

            {/* The content determines the size of the wrapper */}
            <div className="p-8"> 
                {children}
            </div>
        </div>
    );
}