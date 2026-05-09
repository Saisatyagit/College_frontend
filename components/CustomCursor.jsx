"use client";

import {
  useEffect,
  useState,
} from "react";

const CustomCursor = () => {

  const [position, setPosition] =
    useState({

      x: 0,
      y: 0,

    });

  const [clicked, setClicked] =
    useState(false);

  useEffect(() => {

    const moveCursor = (e) => {

      setPosition({

        x: e.clientX,
        y: e.clientY,

      });

    };

    const mouseDown = () => {

      setClicked(true);

    };

    const mouseUp = () => {

      setClicked(false);

    };

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    window.addEventListener(
      "mousedown",
      mouseDown
    );

    window.addEventListener(
      "mouseup",
      mouseUp
    );

    return () => {

      window.removeEventListener(
        "mousemove",
        moveCursor
      );

      window.removeEventListener(
        "mousedown",
        mouseDown
      );

      window.removeEventListener(
        "mouseup",
        mouseUp
      );

    };

  }, []);

  return (
    <>
      {/* OUTER GLOW */}
      <div
        style={{

          position:
            "fixed",

          top:
            position.y - 20,

          left:
            position.x - 20,

          width:
            clicked
              ? "30px"
              : "40px",

          height:
            clicked
              ? "30px"
              : "40px",

          borderRadius:
            "50%",

          background:
            "rgba(59,130,246,0.25)",

          pointerEvents:
            "none",

          zIndex:
            9999,

          transition:
            "all 0.15s ease",

          filter:
            "blur(8px)",

        }}
      />

      {/* MAIN DOT */}
      <div
        style={{

          position:
            "fixed",

          top:
            position.y - 6,

          left:
            position.x - 6,

          width:
            clicked
              ? "10px"
              : "12px",

          height:
            clicked
              ? "10px"
              : "12px",

          borderRadius:
            "50%",

          background:
            "linear-gradient(135deg,#06b6d4,#3b82f6)",

          pointerEvents:
            "none",

          zIndex:
            99999,

          transition:
            "all 0.08s ease",

          boxShadow:
            "0 0 20px rgba(59,130,246,0.8)",

        }}
      />
    </>
  );

};

export default CustomCursor;