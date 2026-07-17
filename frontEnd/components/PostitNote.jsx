import React from "react";
import { RoughRectangle } from "./graphics/RoughBox";

const PostitNote = ({ children, className = "" }) => {
  return (
    // 'rotate-1' adds that hand-placed, slightly askew feel
    <div
      className={`relative w-64 h-54 p-6 bg-yellow-200 shadow-md rotate-358 hover:rotate-360 transition-transform ${className}`}
    >
      {/* Optional: Add a subtle 'pin' or 'tape' effect at the top */}
      <div className="absolute -top-3 left-1/3 w-10 h-6 bg-orange-200 opacity-60 -rotate-2" />

      {/* Use the RoughRectangle for the border to maintain the hand-drawn style */}
      <p className="text-md">Quick Notes</p>

      {/* Content Area */}
      <div className="font-handwriting text-lg text-gray-800 leading-relaxed">
        Dynamic Programming 🧩
        <p className="text-sm">
          Dynamic Programming solves complex problems by breaking them into
          overlapping subproblems and storing previously computed results.
        </p>
      </div>
    </div>
  );
};

export default PostitNote;
