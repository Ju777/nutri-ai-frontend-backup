import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";
import { hover, ui } from "../../../styles/designSystem";

const baseStyles =
  "inline-flex items-center justify-center font-semibold transition rounded-full focus:outline-none disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "bg-green-500 text-white hover:bg-green-900",
  secondary: "bg-yellow text-black hover:bg-yellow/80",
  ghost: "bg-transparent text-green-900 hover:bg-green-500/10",
  danger: "bg-red text-white hover:bg-red/90",
};

const sizes = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        hover[variant],
        ui.focus,
        ui.disabled,
        className,
      )}
      
      {...props}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(["primary", "secondary", "ghost", "danger"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  className: PropTypes.string,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
};

export default Button;
