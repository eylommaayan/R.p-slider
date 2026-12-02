import { useRef, useState } from "react";
import { descriptions, images } from "../data";
import { ArrowLeft, ArrowRight } from "lucide-react";

const getRandomNumber = () => Math.floor(Math.random() * 41) - 20;
const getRandomRotations = () => images.map(() => getRandomNumber());

// How far (px) the image must be dragged to switch to the next/previous one
const SWIPE_THRESHOLD = 80;

const Slider = () => {
  const [index, setIndex] = useState(2);
  // Rotations are kept in state so they don't change on every render while dragging
  const [rotations, setRotations] = useState(getRandomRotations);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);

  const goTo = (newIndex) => {
    setIndex((newIndex + images.length) % images.length);
    setRotations(getRandomRotations());
  };

  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startX.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setDragX(e.clientX - startX.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    if (dragX <= -SWIPE_THRESHOLD) next();
    else if (dragX >= SWIPE_THRESHOLD) prev();
    setIsDragging(false);
    setDragX(0);
  };

  return (
    //   Container
    <div className="relative">
      {/* Slider */}
      <div className="flex gap-x-20 lg:items-start items-center lg:flex-row flex-col">
        {/* Images */}
        <div
          className={`sm:w-[400px] sm:h-[400px] w-[300px] h-[300px] relative select-none touch-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {images.map((image, i) => {
            const isActive = i === index;
            return (
              <img
                key={i}
                src={image}
                draggable={false}
                className={`w-full h-full absolute object-cover rounded-3xl ${
                  isActive && isDragging
                    ? "transition-none"
                    : "transition-all duration-300"
                } ${isActive ? "activeImage" : "inactiveImage"}`}
                style={{
                  transform: isActive
                    ? `translateX(${dragX}px) rotate(${dragX / 20}deg)`
                    : `rotate(${rotations[i]}deg)`,
                }}
              />
            );
          })}
        </div>
        {/* Descriptions */}
        <div className="relative sm:w-[400px] w-[320px] mt-22 lg:mt-5">
          {descriptions.map((desc, i) => (
            <p
              dir="rtl"
              className={`text-center sm:text-xl text-gray-600 absolute transition-all duration-300 ${
                i === index ? "activeDesc delay-200" : "inactiveDesc"
              }`}
              key={i}
            >
              {desc}
            </p>
          ))}
        </div>
      </div>
      {/* Controls  */}
      <div className="absolute bottom-0 lg:-bottom-20 left-1/2 -translate-1/2 flex gap-x-5">
        <button
          className="bg-gray-100 p-1.5 cursor-pointer rounded-full text-gray-600 hover:bg-gray-200 transition-colors"
          onClick={prev}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          className="bg-gray-100 p-1.5 cursor-pointer rounded-full text-gray-600 hover:bg-gray-200 transition-colors"
          onClick={next}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Slider;
