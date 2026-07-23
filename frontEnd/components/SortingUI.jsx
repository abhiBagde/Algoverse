import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import RoughBox from "./graphics/RoughBoxE";
import RoughTree from "./graphics/RoughTree";
import { useGlobal } from "./globalVar";
import ComplexityRunBar from "./ComplexityRunBar";
import axios from "axios";
import AuthContext from "../context/AuthContext";
import LabelBox from "./graphics/LabelBox";
const SortingUI = () => {
  const containerRef = useRef();
  const { VITE_API_URL } = useContext(AuthContext);

  const [currStep, setCurrStep] = useState([]);
  const {
    activeAlgorithm,
    value,
    animate,
    setArray,
    array,
    setValue,
    activeSection,
    speed,
    setAnimate,
  } = useGlobal();
  const [divWidth, setDivWidth] = useState(0);
  const [divHeight, setDivHeight] = useState(0);
  const [mergeTreeData, setMergeTreeData] = useState(null);

  const [displayArray, setDisplayArray] = useState([]);
  const cancelAnimation = useRef(false);
  //Animation function for Updating the display array
  const animateDisplay = async (steps) => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    let arrCopy = [...array];
    for (const step of steps) {
      if (cancelAnimation.current) {
        break; // Stop the animation immediately
      }

      if (step.type === "swap") {
        const [i, j] = step.indices;
        [arrCopy[i], arrCopy[j]] = [arrCopy[j], arrCopy[i]];
      }
      setCurrStep(step);
      setDisplayArray([...arrCopy]);
      await sleep(speed);
    }
    setAnimate(false);
  };
  const runAlgo = async () => {
    if (animate) return;
    cancelAnimation.current = false;
    const algo = activeAlgorithm.replaceAll(" ", "").toLowerCase();
    const res = await axios.post(`${VITE_API_URL}algorithm/${algo}/`, {
      array: array,
    });
    console.log(res);
    setAnimate(true);
    animateDisplay(res.data.steps);
  };

  //Generating array
  const generateArray = () => {
    const length = Math.floor(5 + (value / 100) * 15); // array length

    const array = Array.from(
      { length },
      () => Math.floor(Math.random() * 50) + 1,
    );
    return array;
  };
  // writing a function so that the height and width of the bars can be changed according to the array

  function BarHeight() {
    var barHeight = (divHeight - 6 * (array.length - 1)) / array.length - 1;
    var barHeight = Math.floor(barHeight);
    return barHeight;
  }

  function barWidth(arr) {
    const maxValue = Math.max(...array);
    var BarWidth = ((arr / maxValue) * divWidth) / 0.77;
    var BarWidth = Math.floor(BarWidth);
    return BarWidth;
  }

  // generating array whenever the value of slider changes
  useLayoutEffect(() => {
    cancelAnimation.current = true;

    const newArray = generateArray();

    setArray(newArray);
    setDisplayArray(newArray);

    setAnimate(false);
    setCurrStep([]);
  }, [value, activeAlgorithm]);
  useEffect(() => {
    if (!containerRef.current) return;

    setDivWidth(containerRef.current.clientWidth);
    setDivHeight(containerRef.current.clientHeight);

    const observer = new ResizeObserver(([entry]) => {
      setDivWidth(entry.contentRect.width);
      setDivHeight(entry.contentRect.height);
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);
  return (
    <div className="  flex-1 flex gap-0 flex-col ">
      <ComplexityRunBar runAlgo={runAlgo} />
      <div
        ref={containerRef}
        className="flex flex-col  justify-center   gap-0.5 w-[70%] h-[77%]  "
      >
        {divHeight === 0 || divWidth === 0 ? <p>Initializing layout</p> : ""}
        {!animate
          ? displayArray.map((arr, index) => (
              <div key={index} className=" items-start p-0 m-0">
                {/* {console.log("barWidth , BarHeight", barWidth(arr), BarHeight())} */}
                {console.log(divHeight)}
                <RoughBox
                  width={barWidth(arr)}
                  height={BarHeight()}
                  fill={currStep?.type === "Final Sorted" ? "#A5F3FC" : "#000"}
                />
              </div>
            ))
          : displayArray.map((arr, index) => {
              const compareHighlight =
                currStep?.type === "compare" &&
                currStep?.indices?.includes(index);
              const swapHighlight =
                currStep?.type === "swap" && currStep?.indices?.includes(index);
              let fill = "#000";
              if (swapHighlight) {
                fill = "#44ff00";
              }
              if (compareHighlight) {
                fill = "#fa3939";
              }
              currStep?.type === "Final Sorted" ? (fill = "#A5F3FC") : "";
              return (
                <div key={index} className=" items-start p-0 m-0">
                  {/* {console.log("barWidth , BarHeight", barWidth(arr), BarHeight())} */}
                  <RoughBox
                    width={barWidth(arr)}
                    height={BarHeight()}
                    fill={fill}
                  />
                </div>
              );
            })}
      </div>
      <div className="pt-2 flex flex-row  gap-3  ">
        <LabelBox
          color={"#fa3939"}
          text={"compare"}
          className={"flex  text-sm flex-row"}
        />
        {"  "}
        <LabelBox
          color={"#44ff00"}
          text={"swap"}
          className={"flex text-sm flex-row"}
        />
      </div>
    </div>
  );
};

export default SortingUI;
