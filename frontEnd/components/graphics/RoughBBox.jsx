import { useRef, useEffect } from "react";
import rough from "roughjs";

const RoughBBox = ({
  children,

  // Rectangle position
  x = 120,
  y = 50,

  // Rectangle size
  width = 200,
  height = 200,

  //fill color
  fill,
}) => {
  const svgRef = useRef(null);
  const svgWidth = x + width + 20;
  const svgHeight = y + height + 20;
  useEffect(() => {
    // Clear previous drawing
    svgRef.current.innerHTML = "";

    const rc = rough.svg(svgRef.current);

    const node = rc.rectangle(x, y, width, height, {
      fill: fill,
      stroke: "black",
    });

    svgRef.current.appendChild(node);
  }, [x, y, width, height]);

  return (
    <div>
      <svg ref={svgRef} width={svgWidth} height={svgHeight} style={{}}>
        {children}
      </svg>{" "}
    </div>
  );
};

export default RoughBBox;
