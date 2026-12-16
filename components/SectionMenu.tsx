"use client";

import type { Content } from "@/data/types";

type Props = {
  sections: Content["ui"]["sections"];
};

const menu = [
  "about",
  "experience",
  "projects",
  "skills",
  "education",
] as const;

export default function SectionMenu({ sections }: Props) {
  const onClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    // 새 탭 열기(Ctrl/Cmd/Shift 클릭, 가운데 클릭)는 브라우저 기본 동작 유지
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    // CSS의 scroll-behavior(smooth, reduced-motion)와 scroll-margin을 그대로 따라요
    target.scrollIntoView({ block: "start" });
  };

  return (
    <nav aria-label="Sections" className="menu">
      {menu.map((id) => (
        <a key={id} href={`#${id}`} onClick={(e) => onClick(e, id)}>
          <div className="line" />
          {sections[id]}
        </a>
      ))}
    </nav>
  );
}
