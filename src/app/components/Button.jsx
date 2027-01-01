import React from "react";
import "./Button.css";

// Shared button. On hover a circle fills it from the bottom and the label rolls.
// Renders a link when it gets an href, otherwise a button.
function Button({ href, className = "", children, ...props }) {
  const Tag = href ? "a" : "button";

  return (
    <Tag
      {...(href ? { href } : { type: "button" })}
      className={`btn ${className}`}
      {...props}
    >
      <span className="btn__mask">
        <span className="btn__roll">{children}</span>
        <span className="btn__roll btn__roll--next" aria-hidden="true">
          {children}
        </span>
      </span>
    </Tag>
  );
}

export default Button;
