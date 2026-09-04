"use client";

import React from "react";
import {
  FaXTwitter,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";
import { socialLinks } from "app/config";

const YEAR = new Date().getFullYear();

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-muted hover:text-accent transition-colors"
    >
      <Icon aria-hidden="true" />
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="flex text-lg gap-3.5 float-right">
      <SocialLink
        href={socialLinks.twitter}
        icon={FaXTwitter}
        label="Bilal Ahmad on X"
      />
      <SocialLink
        href={socialLinks.github}
        icon={FaGithub}
        label="Bilal Ahmad on GitHub"
      />
      <SocialLink
        href={socialLinks.instagram}
        icon={FaInstagram}
        label="Bilal Ahmad on Instagram"
      />
      <SocialLink
        href={socialLinks.linkedin}
        icon={FaLinkedinIn}
        label="Bilal Ahmad on LinkedIn"
      />
      <SocialLink
        href={socialLinks.whatsapp}
        icon={FaWhatsapp}
        label="Chat with Bilal Ahmad on WhatsApp"
      />
      <SocialLink
        href={socialLinks.email}
        icon={TbMailFilled}
        label="Email Bilal Ahmad"
      />
    </div>
  );
}

export default function Footer() {
  return (
    <small className="block mt-10 pt-5 border-t border-line text-muted">
      <time>© {YEAR}</time>{" "}
      <a
        className="no-underline text-ink hover:text-accent transition-colors"
        href={socialLinks.email}
        target="_blank"
        rel="noopener noreferrer"
      >
        Bilal Ahmad
      </a>
      <SocialLinks />
    </small>
  );
}
