"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  maxHeight: string;
  className?: string;
};

export default function Scroll({ children, maxHeight, className }: Props) {
  const viewRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ height: 0, top: 0 }); // height 0이면 숨김

  useEffect(() => {
    const view = viewRef.current;
    const content = contentRef.current;
    if (!view || !content) return;

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = view;
      if (scrollHeight <= clientHeight + 1) {
        setThumb({ height: 0, top: 0 });
        return;
      }
      const height = Math.max((clientHeight / scrollHeight) * clientHeight, 24);
      const top =
        (scrollTop / (scrollHeight - clientHeight)) * (clientHeight - height);
      setThumb({ height, top });
    };

    view.addEventListener("scroll", update, { passive: true });
    // 관찰을 시작하면 처음에 한 번 호출되고, 크기가 바뀔 때마다 다시 호출돼요
    const observer = new ResizeObserver(update);
    observer.observe(view);
    observer.observe(content);

    return () => {
      view.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="scroll">
      <div ref={viewRef} className={`scroll-view ${className ?? ""}`} style={{ maxHeight }}>
        <div ref={contentRef}>{children}</div>
      </div>
      {thumb.height > 0 && (
        <div
          className="scroll-thumb"
          aria-hidden="true"
          style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
        />
      )}
    </div>
  );
}