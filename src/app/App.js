import { Contact } from "../features/contact";
import { Experience } from "../features/experience";
import { Header } from "../features/header";
import { Hero } from "../features/hero";
import { Projects } from "../features/projects";

function App() {
  return (
    <div className="mx-auto flex max-w-[720px] flex-col gap-[88px] px-6">
      <Header />
      <main className="flex flex-col gap-[88px]">
        <Hero />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

export default App;
