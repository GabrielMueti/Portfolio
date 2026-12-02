import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Mascot from "./components/Mascot";
import useProjects from "./hooks/useProjects";
import useSiteSettings from "./hooks/useSiteSettings";
import useEditMode from "./hooks/useEditMode";

function App() {
  const { projects, isLoading, error } = useProjects();
  const { settings, isLoading: settingsLoading } = useSiteSettings();
  const { editMode, enableEditMode, exitEditMode } = useEditMode();

  // Browser tab title and Google description
  useEffect(() => {
    document.title = settings.seoTitle || settings.name;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", settings.seoDescription || settings.tagline);
  }, [settings]);

  if (settingsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  const hasAbout = Boolean(
    settings.aboutText || settings.profileImage || settings.skills.length > 0
  );

  return (
    <>
      <Navbar
        name={settings.name}
        hasAbout={hasAbout}
        availabilityText={settings.availabilityText}
        logoUrl={settings.logoUrl}
        studioUrl={settings.studioUrl}
        editMode={editMode}
        onExitEditMode={exitEditMode}
      />

      <main>
        <Hero
          name={settings.name}
          tagline={settings.tagline}
          socials={settings.socials}
          greeting={settings.heroGreeting}
          cvUrl={settings.cvUrl}
          cvButtonText={settings.cvButtonText}
          roleLabel={settings.roleLabel}
          roleTitle={settings.roleTitle}
          stats={settings.stats}
          orbitText={settings.orbitText}
        />

        <About
          name={settings.name}
          eyebrow={settings.aboutEyebrow}
          heading={settings.aboutHeading}
          text={settings.aboutText}
          image={settings.profileImage}
          skillsHeading={settings.skillsHeading}
          skills={settings.skills}
        />

        <Projects
          projects={projects}
          isLoading={isLoading}
          error={error}
          eyebrow={settings.projectsEyebrow}
          heading={settings.projectsHeading}
          subtitle={settings.projectsSubtitle}
        />

        <Contact
          eyebrow={settings.contactEyebrow}
          heading={settings.contactHeading}
          subtitle={settings.contactSubtitle}
          buttonText={settings.contactButtonText}
          email={settings.email}
          phone={settings.phone}
          location={settings.location}
          socials={settings.socials}
        />
      </main>


      <Footer
  name={settings.name}
  text={settings.footerText}
  studioUrl={settings.studioUrl}
  logoUrl={settings.logoUrl}
  onAdminClick={enableEditMode}
/>

      {settings.mascotEnabled && <Mascot />}
    </>
  );
}

export default App;