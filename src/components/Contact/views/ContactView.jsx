import React from "react";
import contactModel from "../models/contactModel";

export default function ContactView() {
  const contact = contactModel.getContactInfo();

  return (
    <section id="contact" className="scroll-mt-24 bg-ink-950 px-6 py-20 text-paper-50">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-400">Contact</p>
        <h2 className="mt-3 font-serif text-4xl text-white">{contact.heading}</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-paper-200">{contact.message}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {contact.channels.map((channel) => (
            <a
              key={channel.name}
              href={channel.url}
              target={channel.type === "social" ? "_blank" : undefined}
              rel={channel.type === "social" ? "noopener noreferrer" : undefined}
              className="focus-ring rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-white/30"
            >
              <p className="text-xs uppercase tracking-wider text-paper-200">{channel.name}</p>
              <p className="mt-2 text-base text-white">{channel.value}</p>
            </a>
          ))}
        </div>
        <a
          href="/Manas_Agnihotri_Resume.pdf"
          download
          className="focus-ring mt-8 inline-flex rounded-full bg-copper-500 px-5 py-2.5 text-sm font-semibold text-ink-950 hover:bg-copper-400"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
