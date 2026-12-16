"use client";

import { useState } from "react";
import type { Detail } from "@/data/types";
import UserIcon from "./icons/UserIcon";
import ToolIcon from "./icons/ToolIcon";
import Button from "./Button";

export default function DetailBody({ detail }: { detail: Detail }) {
  const [tab, setTab] = useState(0);
  const current = detail.tabs[tab];
  const hasTabs = detail.tabs.length > 1;

  return (
    <div className="detailBody">
      {hasTabs && (
        <div role="tablist" className="tabs">
          {detail.tabs.map((t, i) => (
            <Button
              key={t.label}
              text={t.label}
              scheme="black"
              role="tab"
              selected={i === tab}
              onClick={() => setTab(i)}
            />
          ))}
        </div>
      )}

      <div className="summary">
        <div className="row">
          <UserIcon />
          <p>{current.role}</p>
        </div>
        <div className="row">
          <ToolIcon />
          <p>{current.stack.join(" · ")}</p>
        </div>
      </div>

      <div className="timeline">
        {current.milestones.map((m, i) => (
          <div key={i} className="timeLineItem">
            <div className="timelineHead">
              <p>{m.title}</p>
              {m.period && <span>{m.period}</span>}
            </div>
            <p>{m.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}