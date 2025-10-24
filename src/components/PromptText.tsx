import React from "react";

interface PromptTextProps {
  prompt: string;
  typed: string;
}

const PromptText: React.FC<PromptTextProps> = ({ prompt, typed }) => {
  const words = prompt.split(/(\s+)/); // keep spaces
  let charIndex = 0;
  const caretPosition = typed.length - 1; // caret after last typed character

  return (
    <div className="p-2 m-4 text-2xl md:text-3xl font-mono flex flex-wrap justify-center text-center select-none">
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="whitespace-nowrap inline-flex relative">
          {word.split("").map((char, i) => {
            const typedChar = typed[charIndex];
            const isCaret = charIndex === caretPosition;

            let colorClass = "text-gray-400";
            if (typedChar === char) colorClass = "text-green-500";
            else if (typedChar && typedChar !== char) colorClass = "text-red-500";

            charIndex++;

            return (
              <span key={i} className="relative inline-block">
                <span className={colorClass}>
                  {char === " " ? "\u00A0" : char}
                </span>

                {isCaret && (
                  <span
                    className="absolute left-full top-0 w-[2px] h-full bg-black"
                    style={{ animation: "blink 1s step-start infinite" }}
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
