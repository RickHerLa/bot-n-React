import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "destructive";
  rounded?: boolean; // nuevo parámetro opcional
}

export const Button = ({
  variant = "primary",
  rounded = false,
  children,
  ...props
}: ButtonProps) => {
  let baseClass =
    "px-3 py-2 text-sm font-semibold shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2";

  // borde redondeado según prop
  const borderClass = rounded ? "rounded-full" : "rounded-md";

  let variantClass = "";

  if (variant === "primary") {
    variantClass =
      "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600";
  } else if (variant === "outline") {
    variantClass =
      "bg-white text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50";
  } else if (variant === "destructive") {
    variantClass =
      "bg-red-500 text-white hover:bg-red-600 focus-visible:outline-indigo-600";
  }

  const className = `${baseClass} ${borderClass} ${variantClass}`;

  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  );
};
