import React from "react";

export const ThemeProbe = () => {
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent | MediaQueryList) =>
      setDark("matches" in e ? e.matches : (e as MediaQueryList).matches);

    // inicjalne
    handler(mq);
    // nasłuch
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  return <p aria-label="theme">{dark ? "dark" : "light"}</p>;
};
