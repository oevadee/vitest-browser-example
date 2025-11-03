import React from "react";

export const ResponsiveBox = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver((entries) => {
      const cr = entries[0].contentRect;
      setWidth(cr.width);
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const label = width < 400 ? "mobile" : "desktop";
  return (
    <div>
      <div ref={ref} data-testid="box" />
      <p aria-label="mode">{label}</p>
    </div>
  );
};
