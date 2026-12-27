import { ButtonLink, CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from "../../components";

export function Hero() {
  return (
    <section id="top" className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center gap-5">
        <img
          src={`${process.env.PUBLIC_URL}/avatar.webp`}
          alt="Illustrated portrait of Ismael"
          width="80"
          height="80"
          className="h-20 w-20 rounded-full"
        />
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-heading">
            Hi, I'm Ismael
          </h1>
          <p className="text-mint">Full Stack Developer, React and Python</p>
        </div>
      </div>
      <p className="text-[19px] leading-[1.6] text-body">
        I build and optimize business applications, from the database to the interface. I currently
        work remotely at CORUS Consulting, on an ERP that connects with SAP and CRM systems.
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink variant="primary" href={`mailto:${EMAIL}`}>
          Email me
        </ButtonLink>
        <ButtonLink href={GITHUB_URL}>GitHub</ButtonLink>
        <ButtonLink href={LINKEDIN_URL}>LinkedIn</ButtonLink>
        <ButtonLink href={CV_URL} download>
          Download CV
        </ButtonLink>
      </div>
    </section>
  );
}
