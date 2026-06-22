export function RoughCircle({
    r = 40
}) {

    const cx = r + 5;
    const cy = r + 5;

    return (
        <svg width={r*2+10} height={r*2+10}>
            <ellipse
                cx={cx}
                cy={cy}
                rx={r}
                ry={r-2}
                fill="none"
                stroke="black"
                strokeWidth="2"
            />

            <ellipse
                cx={cx+1}
                cy={cy-1}
                rx={r-1}
                ry={r}
                fill="none"
                stroke="black"
                strokeWidth="1"
            />
        </svg>
    );
}