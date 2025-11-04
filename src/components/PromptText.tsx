import React from "react";

interface PromptTextProps {
  prompt: string;
  typed: string;
}

const PromptText: React.FC<PromptTextProps> = ({ prompt, typed }) => {
  const words = prompt.split(/(\s+)/); 
  let charIndex = 0;
  const caretPosition = typed.length - 1;

  return (
    <div className="p-2 m-4 text-2xl md:text-3xl font-mono flex flex-wrap justify-center text-center select-none">
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="whitespace-nowrap inline-flex relative"
        >
          {word.split("").map((char, i) => {
            const typedChar = typed[charIndex];
            const isCaret = charIndex === caretPosition;

            // Base color logic
            let colorClass = "text-gray-400";
            let extraClass = "";

            if (typedChar === char) {
              colorClass = "text-green-400";
              extraClass =
                  "animate-pop text-green-600 drop-shadow-[0_0_10px_#22c55e]";
              
            } else if (typedChar && typedChar !== char) {
              colorClass = "text-red-500";
              extraClass =
                  "animate-pop text-red-800 drop-shadow-[0_0_10px_#22c55e]";
            }

            charIndex++;

            return (
              <span key={i} className="relative inline-block">
                <span
                  className={`${colorClass} ${extraClass} transition-transform duration-150 ease-out`}
                >
                  {char === " " ? "\u00A0" : char}
                </span>

                {isCaret && (
                  <span
                    className="absolute left-full top-0 w-[2px] h-full bg-black animate-blink"
                  ></span>
                )}
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};

export default PromptText;
