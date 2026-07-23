import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import RoughBox from "./graphics/RoughBoxE";
import { useGlobal } from "./globalVar";
import ComplexityRunBar from "./ComplexityRunBar";
import axios from "axios";
import AuthContext from "../context/AuthContext";
import LabelBox from "./graphics/LabelBox";
import RunButton from "./graphics/RunButton";
import RoughSqaure from "./graphics/RoughSquare";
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
    speed,
    activeSection,
    setSpeed,
    setAnimate,
  } = useGlobal();
  const [divWidth, setDivWidth] = useState(0);
  const [divHeight, setDivHeight] = useState(0);
  const [searchValue, setSearchValue] = useState(null);
  const [displayArray, setDisplayArray] = useState([]);
  const cancelAnimation = useRef(false);
  const [found, setFound] = useState(null);

  // Linear Search Algorithm
  const runAlgo = async (e) => {
    console.log(searchValue);
    if (animate) return;
    cancelAnimation.current = false;
    setFound(null);

    const algo = activeAlgorithm.replaceAll(" ", "").toLowerCase();
    const res = await axios.post(`${VITE_API_URL}algorithm/${algo}/`, {
      array: array,
      search: searchValue,
    });
    let steps = res.data.steps;
    setDisplayArray(res.data.steps[0]["array"]);
    setAnimate(true);
    steps.shift();
    console.log(steps);
    animateDisplay(steps);
  };
  //Animation function for Updating the display array
  const animateDisplay = async (steps) => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    let arrCopy = [...array];
    for (const step of steps) {
      if (cancelAnimation.current) {
        break; // Stop the animation immediately
      }
      console.log(step);
      setCurrStep(step);
      await sleep(speed);
      if (step?.type == "found") break;
    }
    setAnimate(false);
  };

  //Generating array
  const generateArray = () => {
    const length = Math.floor(10 + (value / 100) * 70); // array length

    const array = Array.from({ length }, () => Math.floor(Math.random() * 300));
    return array;
  };
  // writing a function so that the height and width of the bars can be changed according to the array

  function BarHeight() {
    var barHeight = (divHeight - 6 * (array.length - 1)) / array.length - 1;
    var barHeight = Math.floor(barHeight);
    return barHeight;
  }
  useEffect(() => {
    setSpeed(700);
  }, []);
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
  }, [value, activeAlgorithm, activeSection]);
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
        className="flex flex-col h-full  justify-center    "
      >
        <div
          className={`flex gap-2 flex-row align-middle items-center ${animate ? "pointer-events-none " : ""}`}
        >
          <input
            type="number"
            className={"flex items-center align-middle justify-center"}
            onClick={() => runAlgo}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Enter a Number to search  [0 to 300]"
            className="border-2 w-full  text-center border-black/60 border-dashed rounded-sm h-7.5 "
            onKeyDown={(e) => {
              if (["e", "E", "+", "-"].includes(e.key)) {
                e.preventDefault();
              }
            }}
          />
          <RunButton
            text={"Search"}
            hheight={30}
            wwidth={75}
            color={"#A5F3FC"}
            onClick={(e) => runAlgo(e)}
            className={`-top-1  items-center hover:cursor-pointer `}
          />
        </div>

        <div className="flex flex-row  flex-wrap justify-center my-auto gap-1  ">
          {divHeight === 0 || divWidth === 0 ? <p>Initializing layout</p> : ""}
          {activeAlgorithm == "Linear Search"
            ? displayArray.map((arr, index) => {
                const compareHighlight =
                  currStep?.type === "compare" && currStep?.Index == index;
                const found =
                  currStep?.type === "found" && currStep?.Index == index;

                let fill = "#e0e0e0";
                if (compareHighlight) {
                  fill = "#fa3939";
                }
                if (found) {
                  fill = "#44ff00";
                }
                return (
                  <div key={index} className="  p-0 m-0">
                    {/* {console.log("barWidth , BarHeight", barWidth(arr), BarHeight())} */}
                    <RoughSqaure
                      text={arr}
                      width={31}
                      height={29}
                      fill={fill}
                    />
                  </div>
                );
              })
            : displayArray.map((arr, index) => {
                console.log(displayArray[currStep?.high]);
                const compareHighlight =
                  currStep?.type === "compare" && currStep?.high == index;
                const compareHighlight2 =
                  currStep?.type === "compare" && currStep?.low == index;
                const mid =
                  currStep?.type === "compare" && currStep?.mid == index;
                const found =
                  currStep?.type === "found" && currStep?.Index == index;

                let fill = "#e0e0e0";
                if (mid) {
                  fill = "#00fff2";
                }
                if (compareHighlight || compareHighlight2) {
                  fill = "#fa3939";
                }
                if (found) {
                  fill = "#44ff00";
                }
                return (
                  <div key={index} className="  p-0 m-0">
                    {/* {console.log("barWidth , BarHeight", barWidth(arr), BarHeight())} */}
                    <RoughSqaure
                      text={arr}
                      className={"flex flex-col items-center justify-center"}
                      width={31}
                      height={29}
                      fill={fill}
                    />
                  </div>
                );
              })}
        </div>
      </div>
      <div className="pt-2 flex flex-row mt-auto  gap-3  ">
        <LabelBox
          color={"#fa3939"}
          text={"comparing High and Low"}
          className={"flex  text-sm flex-row"}
        />
        {"  "}
        <LabelBox
          color={"#44ff00"}
          text={"found"}
          className={"flex text-sm flex-row"}
        />
        <LabelBox
          color={"#00fff2"}
          text={"Mid value"}
          className={"flex text-sm flex-row"}
        />
      </div>
    </div>
  );
};

export default SortingUI;
