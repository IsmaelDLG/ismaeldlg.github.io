import { EMAIL, Section, SectionTitle } from "../../components";

export function Contact() {
  return (
    <Section id="contact" className="gap-3">
      <SectionTitle>Get in touch</SectionTitle>
      <p>Have a project in mind, or just want to say hello? Write to me.</p>
      <a
        href={`mailto:${EMAIL}`}
        className="inline-flex min-h-[44px] items-center self-start text-[19px] font-medium text-mint hover:text-mint-light"
      >
        {EMAIL}
      </a>
    </Section>
  );
}
