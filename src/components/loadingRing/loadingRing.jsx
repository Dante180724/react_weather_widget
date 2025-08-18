import React from "react";

export default function LoadingRing({
  size = 40,
  thickness = 4,
  colorClass = "text-blue-500",
  label,
}) {
  return (
    <div className="flex flex-col items-center justify-center mt-8">
      <div
        className={`animate-spin rounded-full border-gray-200 border-solid ${colorClass}`}
        style={{
          width: size,
          height: size,
          borderWidth: thickness,
          borderTopColor: "currentColor",
        }}
      ></div>
      {label && <p className="mt-2 text-sm text-gray-600">{label}</p>}
    </div>
  );
}
