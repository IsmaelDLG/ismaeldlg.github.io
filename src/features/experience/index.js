import { SectionTitle } from "../../components";
import { education, jobs } from "./timeline";

function TimelineItem({ period, title, description, stack }) {
  return (
    <div className="flex flex-col gap-x-8 gap-y-1.5 sm:flex-row">
      <p className="shrink-0 font-mono text-[13px] leading-[26px] sm:w-[136px]">{period}</p>
      <div className="flex min-w-0 flex-col gap-1.5">
        <h3 className="text-[17px] font-semibold leading-[26px] text-heading">{title}</h3>
        <p>{description}</p>
        {stack && <p className="text-sm">{stack.join(", ")}</p>}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="flex scroll-mt-8 flex-col gap-8">
      <SectionTitle>Experience</SectionTitle>
      {jobs.map((job) => (
        <TimelineItem key={job.title} {...job} />
      ))}
      <div className="border-t border-line pt-8">
        <TimelineItem {...education} />
      </div>
    </section>
  );
}
