import { Header } from './components/Header';
import { About } from './sections/About';
import { Domains } from './sections/Domains';
import { Events } from './sections/Events';
import { Gallery } from './sections/Gallery';
import { Hero } from './sections/Hero';
import { Join } from './sections/Join';
import { Projects } from './sections/Projects';
import { Team } from './sections/Team';
import { useActiveSection } from './hooks/useActiveSection';
import { useDomainHashSelection } from './hooks/useDomainHashSelection';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const SECTION_IDS = [
  'home',
  'about',
  'domains',
  'events',
  'projects',
  'team',
  'gallery',
  'join',
] as const;

export function App() {
  useSmoothScroll();
  const activeSection = useActiveSection(SECTION_IDS);
  const { selectedDomainId, selectDomain } = useDomainHashSelection('iot-robotics');

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header activeSection={activeSection} />

      <main id="main-content">
        <Hero
          onSelectFeaturedDomain={() => {
            selectDomain('iot-robotics', { scroll: true, updateHash: true });
          }}
        />
        <About />
        <Domains
          selectedDomainId={selectedDomainId}
          onSelectDomain={(domainId) => {
            selectDomain(domainId, { scroll: false, updateHash: true });
          }}
        />
        <Events />
        <Projects />
        <Team />
        <Gallery />
        <Join />
      </main>
    </div>
  );
}

export default App;
