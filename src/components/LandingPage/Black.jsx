import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const Black = () => {
  const blackRef = useRef(null);
  useGSAP(() => {
    gsap.to(blackRef.current, {
      y: "-100%",
      delay: 1.9,
      duration: 0.8,
    });
  });
  return (
    <div ref={blackRef} className="h-screen w-full bg-[#111] z-20 absolute"></div>
  );
};

export default Black;
