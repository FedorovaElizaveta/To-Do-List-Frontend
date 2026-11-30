import { useEffect, type RefObject } from "react";

type Event = MouseEvent | TouchEvent;

export const useOnClickOuside = <T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null>,
  handler: (e: Event) => void,
) => {
  useEffect(() => {
    const listener = (e: Event) => {
      const el = ref?.current;
      if (!el || el.contains((e?.target as Node) || null)) return;

      handler(e);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
};
