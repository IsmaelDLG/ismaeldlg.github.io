import { EdgeBlur, ScrollTopButton } from "../components";
import { Contact } from "../features/contact";
import { Experience } from "../features/experience";
import { Header } from "../features/header";
import { Hero } from "../features/hero";
import { Projects } from "../features/projects";

function App() {
  return (
    <div className="relative mx-auto max-w-[720px] px-6">
      <EdgeBlur />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <ScrollTopButton />
    </div>
  );
}

export default App;
