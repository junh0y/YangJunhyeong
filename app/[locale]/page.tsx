import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getContent, isLocale } from "@/data";

import Footer from "@/components/Footer";
import UpRightIcon from "@/components/icons/UpRightIcon";
import DetailButton from "@/components/DetailButton";

import KR from '@/public/logos/KR.png';
import EN from '@/public/logos/EN.png';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { profile, ui, experiences, projects, skills, education } = getContent(locale);
  const { sections } = ui;

  return (
    <>
      {/* 이름 (모바일) */}
      <section className="section mobile">
        <h2 className="name">{profile.name}</h2>
        <p className="role">{profile.title}</p>
        <div className="languages">
          <Link
            href="/ko"
            hrefLang="ko"
          >
          <Image src={KR} width={24} height={16} alt="Korean" />
        </Link>
        <Link href="/en" hrefLang="en">
          <Image src={EN} width={24} height={16} alt="English" />
        </Link>
        </div>
      </section>

      {/* 소개 */}
      <section id="about" className="section">
        <h2>{sections.about}</h2>
        <p>{profile.intro}</p>
      </section>

      {/* 경력사항 */}
      <section id="experience" className="section">
        <h2>{sections.experience}</h2>
        {experiences.map((item) => (
          <div
            key={item.company}
            className="description"
          >
            {item.link ? (
            <Link
              href={item.link}
              className="company"
              target="_blank"
              rel="noreferrer"
              aria-label={item.company}
            >
              <Image src={item.logo} width={36} height={36} alt={item.company} />
              <h3>{item.company}</h3>
              <UpRightIcon size={20} />
            </Link>
            ) : (
            <div className="company">
              <Image src={item.logo} width={36} height={36} alt={item.company} />
              <h3>{item.company}</h3>
            </div>
            )}
            <div className="info">
              <p>{item.period}</p>    
              <p>{item.role}</p>
              <ul>
                {item.tasks.map((task, index2) => (
                  <li key={index2}>{task}</li>
                ))}
              </ul>
              <p>{item.stack.join(' · ')}</p>
              {item.detail && (
                <DetailButton
                  text={ui.viewProject}
                  title={item.company}
                  closeLabel={ui.close}
                  detail={item.detail}
                />
              )}
            </div>
          </div>
        ))}
      </section>

      {/* 프로젝트 */}
      <section id="projects" className="section">
        <h2>{sections.projects}</h2>
        {projects.map((item) => (
          <div key={item.name} className="description">
            {item.link ? (
            <Link
              href={item.link}
              className="company"
              target="_blank"
              rel="noreferrer"
              aria-label={item.name}
            >
              <Image src={item.logo} width={36} height={36} alt={item.name} />
              <h3>{item.name}</h3>
              <UpRightIcon size={20} />
            </Link>
            ) : (
            <div className="company">
              <Image src={item.logo} width={36} height={36} alt={item.name} />
              <h3>{item.name}</h3>
            </div>
            )}
            <div className="info">
              <p>{item.period}</p>    
              <p>{item.role}</p>
              <ul>
                {item.tasks.map((task, index2) => (
                  <li key={index2}>{task}</li>
                ))}
              </ul>
              <p>{item.stack.join(' · ')}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 스킬 */}
      <section id="skills" className="section">
        <h2>{sections.skills}</h2>
        {skills.map((skill) => (
          <div key={skill.label} className="description">
            <div className="company">
              <h3>{skill.label}</h3>
            </div>
            <div className="info">
              {skill.items.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
              {skill.notes && (
                <ul>
                  {skill.notes.map((note, index) => (
                    <li key={index}>{note}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* 교육 */}
      <section id="education" className="section">
        <h2>{sections.education}</h2>
        {education.map((item) => (
          <div key={item.school} className="description">
            <div className="company">
              <Image src={item.logo} width={36} height={36} alt={item.school} />
              <h3>{item.school}</h3>
            </div>
            <div className="info">
              <p key={item.period}>{item.period}</p>
              {item.lines && item.lines.map((line, index2) => (
                <p key={index2}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      <Footer profile={profile} ui={ui} />
    </>
  );
}