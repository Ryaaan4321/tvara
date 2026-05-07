export const BlurText = ({ text, isRevealed = false, hoverMode = false, charDelay = 30 }) => {
  return (
    <span
      className={[
        "inline",
        hoverMode && "group/blur cursor-default",
      ].filter(Boolean).join(" ")}
    >
      {text.split("").map((char, i) => (
        <span
          key={i}
          style={{ transitionDelay: `${i * charDelay}ms` }}
          className={[
            "inline-block",
            "blur-md opacity-50",
            "transition-[filter,opacity] duration-[400ms] ease-in-out",
            hoverMode && "group-hover/blur:blur-none group-hover/blur:opacity-100",
            isRevealed && "!blur-none !opacity-100",
            char === " " && "whitespace-pre",
          ].filter(Boolean).join(" ")}
        >
          {char}
        </span>
      ))}
    </span>
  );
};