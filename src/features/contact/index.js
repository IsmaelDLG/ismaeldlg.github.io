import { EMAIL, SectionTitle } from "../../components";

export function Contact() {
  return (
    <section id="contact" className="flex flex-col gap-3 border-t border-line pb-16 pt-10">
      <SectionTitle>Get in touch</SectionTitle>
      <p>Have a project in mind, or just want to say hello? Write to me.</p>
      <a
        href={`mailto:${EMAIL}`}
        className="inline-flex min-h-[44px] items-center self-start text-[19px] font-medium text-mint hover:text-mint-light"
      >
        {EMAIL}
      </a>
    </section>
  );
}
