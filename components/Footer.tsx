import Link from "next/link";
import Image from "next/image";
import type { Content } from "@/data/types";

import EmailIcon from "@/components/icons/EmailIcon";
import GithubIcon from "@/components/icons/GithubIcon";
import LinkedinIcon from "@/components/icons/LinkedinIcon";

import KR from '@/public/logos/KR.png';
import EN from '@/public/logos/EN.png';

type Props = {
  profile: Content["profile"];
  ui: Content["ui"];
};

export default function Footer({
  profile,
  ui,
}:  Props
) {
  return (
    <div className="footer">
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
      <div className="links">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <GithubIcon />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedinIcon />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <EmailIcon />
        </a>
      </div>
      
      <p className="copyright">© {ui.copyright}</p>
    </div>
  );
}