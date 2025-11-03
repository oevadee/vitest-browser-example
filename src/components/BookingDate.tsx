import React from "react";

export const BookingDate = () => {
  const [value, setValue] = React.useState("");
  return (
    <form>
      <input
        data-testid="date"
        type="date"
        min="2025-02-01"
        value={value}
        onChange={(e) => setValue((e.target as HTMLInputElement).value)}
        required
      />
      <p aria-label="valid">{value ? "filled" : "empty"}</p>
    </form>
  );
};
