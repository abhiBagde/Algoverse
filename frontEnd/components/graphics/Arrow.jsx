import { useEffect, useRef } from "react";
import rough from "roughjs";

export default function Arrow({ x1, x2, y1, y2 }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const rc = rough.svg(svgRef.current);
    const arrowLine = (x, y, xt, yt) => {
      const group = document.createElementNS("http://www.w3.org/2000/svg", "g");

      group.appendChild(
        rc.line(x, y, xt, yt, {
          stroke: "black",
          roughness: 0.3,
        }),
      );

      group.appendChild(
        rc.line(xt, yt, xt + 25, yt - 20, {
          stroke: "black",
          roughness: 0.3,
        }),
      );

      group.appendChild(
        rc.line(xt, yt, xt - 25, yt, {
          stroke: "black",
          roughness: 0.3,
        }),
      );

      return group;
    };

    const arrow = arrowLine(x1, y1, x2, y2);
    svgRef.current.appendChild(arrow);
    const ArrowLine = arrowLine();
    svgRef.current.appendChild(ArrowLine);
  }, []);

  return <svg ref={svgRef} width={300} height={200} style={{}} />;
}
