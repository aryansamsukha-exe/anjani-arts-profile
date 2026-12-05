import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { CoverHero } from './components/CoverHero';
import { AboutSection } from './components/AboutSection';
import { MaterialsSection } from './components/MaterialsSection';
import { CollectionsSection } from './components/CollectionsSection';
import { SignatureShowcase } from './components/SignatureShowcase';
import { LightingDecorShowcase } from './components/LightingDecorShowcase';
import { ProcessAndSectors } from './components/ProcessAndSectors';
import { ExpertiseAndGlobal } from './components/ExpertiseAndGlobal';
import { ExhibitionGallery } from './components/ExhibitionGallery';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [brochureMode, setBrochureMode] = useState(false);

  const handleExportPdf = () => {
    window.print();
  };

  return (
    <div className={brochureMode ? 'brochure-mode min-h-screen' : 'min-h-screen bg-[#FAF8F5]'}>
      <TopBar
        brochureMode={brochureMode}
        onToggleMode={() => setBrochureMode((prev) => !prev)}
        onExportPdf={handleExportPdf}
      />

      <main className="brochure-sheet">
        <CoverHero />
        <AboutSection />
        <MaterialsSection />
        <CollectionsSection />
        <SignatureShowcase />
        <LightingDecorShowcase />
        <ProcessAndSectors />
        <ExpertiseAndGlobal />
        <ExhibitionGallery />
        <ContactFooter onExportPdf={handleExportPdf} />
      </main>
    </div>
  );
}

export default App;
