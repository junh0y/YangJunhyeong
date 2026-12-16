import type { Content } from "@/data/types";

import Footer from "@/components/Footer";
import SectionMenu from "@/components/SectionMenu";

export default function Sidebar({
  content,
}: {
  content: Content;
}) {
  const { profile, ui } = content;

  return (
    <aside className="sidebar">
      <div className="intro">
        <p className="name">{profile.name}</p>
        <p className="role">{profile.title}</p>
      </div>

      <SectionMenu sections={ui.sections} />

      <Footer profile={profile} ui={ui} />
    </aside>
  );
}
