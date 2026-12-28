import { Download, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { emailAddress, socialLinks } from "../config";

const outline =
  "inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors";

export function Contact() {
  return (
    <section className="rounded-md border border-line p-6 sm:p-10">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
        Get in touch
      </h2>
      <p className="text-muted mt-2 max-w-xl leading-relaxed">
        Have a role or a project in mind? Send me a message and I&apos;ll get
        back to you.
      </p>
      <div className="flex flex-wrap gap-3 mt-6">
        <a
          href={socialLinks.email}
          className="inline-flex items-center gap-2 rounded-full bg-accent text-white dark:text-paper px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Mail size={14} />
          {emailAddress}
        </a>
        <a
          href={socialLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={outline}
        >
          <FaWhatsapp size={16} />
          WhatsApp
        </a>
        <a href="/Bilal-CV.pdf" download className={outline}>
          Download CV
          <Download size={14} />
        </a>
      </div>
    </section>
  );
}
