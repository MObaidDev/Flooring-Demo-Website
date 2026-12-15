/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  DEMO_PRESETS,
  DemoModeId,
  SurfaceCategory,
  SurfaceItem,
} from './data/surfaces';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MaterialCatalog } from './components/MaterialCatalog';
import { SpecDrawer } from './components/SpecDrawer';
import { CostEstimator } from './components/CostEstimator';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ShowroomFooter } from './components/ShowroomFooter';

function mapCatalogCategoryToEstimatorId(category: SurfaceItem['category'], id: string): string {
  if (id === 'honed-statuario-marble') return 'marble';
  if (category === 'Porcelain & Marble') return 'porcelain';
  if (category === 'Hardwood & SPC Flooring') return 'spc';
  if (category === 'Metallic & Industrial Epoxy') return 'epoxy';
  if (category === 'WPC Wall Panels & Interiors') return 'wpc';
  return 'porcelain';
}

export default function App() {
  const [demoMode, setDemoMode] = useState<DemoModeId>('full-service');
  const [activeCategory, setActiveCategory] = useState<SurfaceCategory>('All Systems');
  const [inspectedItem, setInspectedItem] = useState<SurfaceItem | null>(null);
  const [estimatorSurfaceId, setEstimatorSurfaceId] = useState<string>('porcelain');
  const [prefilledInterest, setPrefilledInterest] = useState<string>('');

  const siteVisitNameRef = useRef<HTMLInputElement>(null);

  const activePreset = useMemo(
    () => DEMO_PRESETS.find((p) => p.id === demoMode) ?? DEMO_PRESETS[0],
    [demoMode]
  );

  const handleSelectDemoMode = (mode: DemoModeId) => {
    setDemoMode(mode);
    const preset = DEMO_PRESETS.find((p) => p.id === mode);
    if (preset) {
      setActiveCategory(preset.defaultCategory);
      setEstimatorSurfaceId(preset.defaultEstimatorSurfaceId);
    }
  };

  const scrollToElementAndFocus = (elementId: string, focusInput?: boolean) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    if (focusInput) {
      setTimeout(() => {
        siteVisitNameRef.current?.focus();
      }, 450);
    }
  };

  const handleEstimateFromDrawer = (item: SurfaceItem) => {
    setEstimatorSurfaceId(mapCatalogCategoryToEstimatorId(item.category, item.id));
    setInspectedItem(null);
    setTimeout(() => {
      scrollToElementAndFocus('estimator');
    }, 150);
  };

  const handleRequestSampleFromDrawer = (item: SurfaceItem, finishName: string) => {
    setPrefilledInterest(`${item.title} (${finishName})`);
    setInspectedItem(null);
    setTimeout(() => {
      scrollToElementAndFocus('showroom', true);
    }, 150);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#181816] flex flex-col overflow-x-clip">
        <Header
          demoMode={demoMode}
          onSelectDemoMode={handleSelectDemoMode}
          onBookSiteVisit={() => scrollToElementAndFocus('showroom', true)}
        />

        <main className="flex-1">
          <Hero preset={activePreset} />

          <MaterialCatalog
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onInspectItem={setInspectedItem}
          />

          <CostEstimator
            selectedSurfaceId={estimatorSurfaceId}
            onSelectSurfaceId={setEstimatorSurfaceId}
          />

          <ProjectsShowcase />
        </main>

        <ShowroomFooter
          prefilledInterest={prefilledInterest}
          nameInputRef={siteVisitNameRef}
        />

        <SpecDrawer
          item={inspectedItem}
          onClose={() => setInspectedItem(null)}
          onEstimateMaterial={handleEstimateFromDrawer}
          onRequestSample={handleRequestSampleFromDrawer}
        />
      </div>
    </MotionConfig>
  );
}
