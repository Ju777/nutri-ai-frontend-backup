export const colors = {
  primary: "green-500",
  primaryHover: "green-700",
  primarySoft: "green-500/10",

  danger: "red-500",
  dangerHover: "red-700",

  text: "gray-700",
  textStrong: "gray-900",

  border: "green-900/10",
  background: "white",
};

/**
 * CARDS SYSTEM (stable, utilisé en production)
 */
export const card = {
  base: "bg-white rounded-2xl border border-green-900/10 shadow-sm hover:shadow-md transition",

  header:
    "flex items-center justify-between px-4 py-3 bg-green-500/5 border-b border-green-900/10",

  body: "overflow-hidden px-4 py-4 space-y-4 text-sm text-gray-700",
};

/**
 * SPACING SYSTEM
 */
export const spacing = {
  page: "max-w-7xl mx-auto px-6 py-8",
  stack: "space-y-4",
};

/**
 * UI STATES (standardisé proprement)
 */
export const ui = {
  focus:
    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500",

  disabled: "disabled:opacity-50 disabled:pointer-events-none",
};

export const hover = {
  primary: "hover:bg-green-700",
  secondary: "hover:bg-yellow/80",
  ghost: "hover:bg-green-500/10",
  danger: "hover:bg-red/90",
};
