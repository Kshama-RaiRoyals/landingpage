import React from "react";

interface CommonButtonProps {
  children: React.ReactNode;   // Button text or JSX
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const CommonButton: React.FC<CommonButtonProps> = ({
  children,
  onClick,
  className = "",
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
         font-semibold
              px-[4vw] py-[1.8vh] rounded-full transition-all text-[1.4vw] border border-black
              inline-block
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default CommonButton;
