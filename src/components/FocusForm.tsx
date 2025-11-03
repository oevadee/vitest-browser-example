import React from "react";

export function FocusForm() {
  return (
    <div>
      <button data-testid="a">A</button>
      <input data-testid="b" placeholder="B" />
      <button data-testid="c">C</button>
    </div>
  );
}
