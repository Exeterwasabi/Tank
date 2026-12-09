import React, { useEffect, useMemo, useState } from 'react';
import {
  Crosshair,
  GitCompare,
  Layers,
  RotateCcw,
  Search,
  Shield,
  SlidersHorizontal,
} from 'lucide-react';
import { BallisticSimulatorView } from './components/BallisticSimulatorView';
import { ComparisonView } from './components/ComparisonView';
import { DeployModal } from './components/DeployModal';
import { RadarChartSvg } from './components/RadarChartSvg';
import { TankBlueprintSvg } from './components/TankBlueprintSvg';
import { SubsystemNode, TANKS_DATABASE, TankRegion, TankUnit } from './data/tanks';

type ActiveView = 'database' | 'compare' | 'ballistics';
type FeatureFilter = 'all' | 'autoloader' | 'aps' | 'turbine';
type SortKey = 'penetration' | 'weight' | 'speed' | 'year';
type DossierTab = 'firepower' | 'armor' | 'mobility' | 'evolution';

const REGIONS: Array<'全部' | TankRegion> = ['全部', '北美', '歐洲', '東亞', '中東'];

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('database');
  const [selectedId, setSelectedId] = useState<string>(TANKS_DATABASE[0].id);
  const [compareLeftId, setCompareLeftId] = useState<string>(TANKS_DATABASE[0].id);
  const [compareRightId, setCompareRightId] = useState<string>(TANKS_DATABASE[1].id);
  const [radarOverlayId, setRadarOverlayId] = useState<string>('');

  // Filters & search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [regionFilter, setRegionFilter] = useState<'全部' | TankRegion>('全部');
  const [featureFilter, setFeatureFilter] = useState<FeatureFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('penetration');

  // Viewport inspection states
  const [visualMode, setVisualMode] = useState<'photo' | 'blueprint'>('photo');
  const [activeSubsystemId, setActiveSubsystemId] = useState<SubsystemNode['id']>('turret');
  const [dossierTab, setDossierTab] = useState<DossierTab>('firepower');
  const [imgErrorIds, setImgErrorIds] = useState<Record<string, boolean>>({});
  const [isDeployOpen, setIsDeployOpen] = useState<boolean>(false);

  const filteredTanks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = TANKS_DATABASE.filter((tank) => {
      if (regionFilter !== '全部' && tank.region !== regionFilter) return false;
      if (featureFilter === 'autoloader' && !tank.specs.autoloader) return false;
      if (featureFilter === 'aps' && !tank.specs.hasAps) return false;
      if (featureFilter === 'turbine' && tank.specs.engineType !== '燃氣渦輪') return false;

      if (!q) return true;
      return (
        tank.designation.toLowerCase().includes(q) ||
        tank.nameZh.toLowerCase().includes(q) ||
        tank.country.toLowerCase().includes(q) ||
        tank.countryCode.toLowerCase().includes(q) ||
        tank.specs.mainGun.toLowerCase().includes(q) ||
        tank.manufacturer.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      switch (sortKey) {
        case 'penetration':
          return b.specs.penetration2000mMm - a.specs.penetration2000mMm;
        case 'weight':
          return b.specs.combatWeightTons - a.specs.combatWeightTons;
        case 'speed':
          return b.specs.maxRoadSpeedKmh - a.specs.maxRoadSpeedKmh;
        case 'year':
          return b.serviceYear - a.serviceYear;
        default:
          return 0;
      }
    });
  }, [searchQuery, regionFilter, featureFilter, sortKey]);

  const activeTank: TankUnit = useMemo(() => {
    return TANKS_DATABASE.find((t) => t.id === selectedId) ?? TANKS_DATABASE[0];
  }, [selectedId]);

  const overlayTank: TankUnit | null = useMemo(() => {
    if (!radarOverlayId || radarOverlayId === activeTank.id) return null;
    return TANKS_DATABASE.find((t) => t.id === radarOverlayId) ?? null;
  }, [radarOverlayId, activeTank.id]);

  // Automatically default to blueprint if selected tank has no studio photo
  useEffect(() => {
    if (!activeTank.image || imgErrorIds[activeTank.id]) {
      setVisualMode('blueprint');
    } else {
      setVisualMode('photo');
    }
    setActiveSubsystemId('turret');
  }, [activeTank.id, activeTank.image, imgErrorIds]);

  const activeSubsystem =
    activeTank.subsystems.find((s) => s.id === activeSubsystemId) ?? activeTank.subsystems[0];

  const handleResetFilters = () => {
    setSearchQuery('');
    setRegionFilter('全部');
    setFeatureFilter('all');
    setSortKey('penetration');
  };

  const handleLaunchCompare = (tankId: string) => {
    setCompareLeftId(tankId);
    if (compareRightId === tankId) {
      const fallback = TANKS_DATABASE.find((t) => t.id !== tankId)?.id ?? TANKS_DATABASE[0].id;
      setCompareRightId(fallback);
    }
    setActiveView('compare');
  };

  const showPhotoStage =
    visualMode === 'photo' && Boolean(activeTank.image) && !imgErrorIds[activeTank.id];

  return (
    <div className="min-h-screen flex flex-col bg-[#070A0F] text-slate-100">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#070A0F]/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('database')}
            className="font-display text-lg font-bold tracking-wider text-slate-100 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            VANGUARD ARCHIVE
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav className="flex items-center gap-5 sm:gap-7 text-sm overflow-x-auto" aria-label="主導覽列">
            <button
              type="button"
              onClick={() => setActiveView('database')}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                activeView === 'database'
                  ? 'border-cyan-400 text-slate-100 font-medium'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              機體圖鑑
            </button>
            <button
              type="button"
              onClick={() => setActiveView('compare')}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                activeView === 'compare'
                  ? 'border-cyan-400 text-slate-100 font-medium'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              雙車對比
            </button>
            <button
              type="button"
              onClick={() => setActiveView('ballistics')}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                activeView === 'ballistics'
                  ? 'border-cyan-400 text-slate-100 font-medium'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              彈道模擬
            </button>
            <button
              type="button"
              onClick={() => setIsDeployOpen(true)}
              className="py-1 whitespace-nowrap shrink-0 border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-colors cursor-pointer hidden sm:inline-block"
            >
              部署指南
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0 hidden md:block">
            <button
              type="button"
              onClick={() => handleLaunchCompare(activeTank.id)}
              className="px-4 py-2 text-xs font-medium bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>開啟對比</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeView === 'compare' && (
          <ComparisonView
            tanks={TANKS_DATABASE}
            leftId={compareLeftId}
            rightId={compareRightId}
            onChangeLeft={setCompareLeftId}
            onChangeRight={setCompareRightId}
          />
        )}

        {activeView === 'ballistics' && (
          <BallisticSimulatorView
            tanks={TANKS_DATABASE}
            initialShooterId={activeTank.id}
            initialTargetId={
              TANKS_DATABASE.find((t) => t.id !== activeTank.id)?.id ?? TANKS_DATABASE[2].id
            }
          />
        )}

        {activeView === 'database' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Control & Roster Rail */}
            <aside className="lg:col-span-4 xl:col-span-3 bg-[#0D121B] border border-slate-800 p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-100">
                    世界主力戰車編目
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono-tabular">
                    收錄 {TANKS_DATABASE.length} 型現役及次世代構型
                  </p>
                </div>
                <SlidersHorizontal className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋代號、國家、主砲口徑..."
                  aria-label="搜尋坦克機體"
                  className="w-full bg-[#070A0F] border border-slate-700 pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus-visible:border-cyan-400"
                />
              </div>

              {/* Region Filter Tabs */}
              <div>
                <p className="text-[11px] text-slate-400 mb-1.5">部署區域篩選</p>
                <div className="grid grid-cols-5 gap-1 bg-[#070A0F] p-1 border border-slate-800">
                  {REGIONS.map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setRegionFilter(region)}
                      className={`py-1.5 text-xs transition-colors whitespace-nowrap cursor-pointer ${
                        regionFilter === region
                          ? 'bg-cyan-500/20 text-cyan-300 font-medium border border-cyan-500/40'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feature & Sort Row */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="feature-filter" className="block text-[11px] text-slate-400 mb-1">
                    系統特徵
                  </label>
                  <select
                    id="feature-filter"
                    value={featureFilter}
                    onChange={(e) => setFeatureFilter(e.target.value as FeatureFilter)}
                    className="w-full bg-[#070A0F] border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus-visible:border-cyan-400"
                  >
                    <option value="all">全部構型</option>
                    <option value="autoloader">配備自動裝彈機</option>
                    <option value="aps">標配硬殺傷 APS</option>
                    <option value="turbine">燃氣渦輪動力</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sort-select" className="block text-[11px] text-slate-400 mb-1">
                    排序指標
                  </label>
                  <select
                    id="sort-select"
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value as SortKey)}
                    className="w-full bg-[#070A0F] border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus-visible:border-cyan-400"
                  >
                    <option value="penetration">主砲穿深由高到低</option>
                    <option value="weight">戰鬥全重由重到輕</option>
                    <option value="speed">公路極速由快到慢</option>
                    <option value="year">服役年份由新到舊</option>
                  </select>
                </div>
              </div>

              {/* Roster List */}
              <div className="divide-y divide-slate-800/80 border-t border-slate-800 max-h-[540px] overflow-y-auto pr-1">
                {filteredTanks.length === 0 ? (
                  <div className="py-8 text-center space-y-3">
                    <p className="text-sm text-slate-400">查無符合條件的戰車機體</p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="px-3 py-1.5 text-xs border border-slate-700 text-cyan-300 hover:border-cyan-400 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>重設篩選條件</span>
                    </button>
                  </div>
                ) : (
                  filteredTanks.map((tank) => {
                    const isSelected = tank.id === activeTank.id;
                    return (
                      <button
                        key={tank.id}
                        type="button"
                        onClick={() => setSelectedId(tank.id)}
                        className={`w-full text-left py-3 px-2.5 transition-colors cursor-pointer block ${
                          isSelected
                            ? 'bg-cyan-500/10 ring-1 ring-inset ring-cyan-500/40'
                            : 'hover:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display text-sm font-semibold truncate ${
                              isSelected ? 'text-cyan-300' : 'text-slate-100'
                            }`}
                          >
                            {tank.designation}
                          </span>
                          <span className="font-mono-tabular text-[11px] text-slate-400 shrink-0">
                            {tank.countryCode}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">{tank.nameZh}</p>
                        <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-mono-tabular text-slate-400">
                          <span>{tank.specs.caliberMm}mm</span>
                          <span aria-hidden="true">·</span>
                          <span>{tank.specs.combatWeightTons.toFixed(1)}t</span>
                          <span aria-hidden="true">·</span>
                          <span>{tank.specs.penetration2000mMm}mm 穿深</span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Main HUD Stage */}
            <section className="lg:col-span-8 xl:col-span-9 space-y-6">
              {/* Hero Header & Visual Viewport */}
              <div className="bg-[#0D121B] border border-slate-800 p-5 hud-frame space-y-5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1.5">
                      <span className="font-mono-tabular text-cyan-400">{activeTank.countryCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeTank.country}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeTank.generation}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{activeTank.serviceYear} 年服役</span>
                      <span aria-hidden="true">·</span>
                      <span>乘員 {activeTank.crew} 名</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 tracking-wide text-balance">
                      {activeTank.designation}
                      <span className="text-slate-400 font-normal text-xl sm:text-2xl ml-3">
                        {activeTank.nameZh}
                      </span>
                    </h1>
                  </div>

                  {/* Viewport Mode & Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {activeTank.image && !imgErrorIds[activeTank.id] && (
                      <div className="flex items-center bg-[#070A0F] border border-slate-700 p-0.5">
                        <button
                          type="button"
                          onClick={() => setVisualMode('photo')}
                          className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            visualMode === 'photo'
                              ? 'bg-cyan-500/20 text-cyan-300 font-medium'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          戰術實像
                        </button>
                        <button
                          type="button"
                          onClick={() => setVisualMode('blueprint')}
                          className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            visualMode === 'blueprint'
                              ? 'bg-cyan-500/20 text-cyan-300 font-medium'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          工程藍圖
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveView('ballistics')}
                      className="px-3 py-2 text-xs border border-slate-700 bg-[#070A0F] text-slate-200 hover:border-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Crosshair className="w-3.5 h-3.5" />
                      <span>彈道測評</span>
                    </button>
                  </div>
                </div>

                {/* Primary 16:9 Stage */}
                <div className="relative aspect-video w-full border border-slate-800 bg-[#06090F] overflow-hidden">
                  {showPhotoStage && activeTank.image ? (
                    <>
                      <img
                        src={activeTank.image}
                        alt={`${activeTank.designation} ${activeTank.nameZh} 戰術側面攝影`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrorIds((prev) => ({ ...prev, [activeTank.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                      {/* Measured contrast scrim */}
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-mono-tabular text-cyan-400">
                            研發製造 · {activeTank.manufacturer}
                          </p>
                          <p className="text-sm text-slate-100 mt-0.5">
                            {activeTank.specs.mainGun} · {activeTank.specs.apsSystem}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setVisualMode('blueprint')}
                          className="self-start sm:self-auto px-3 py-1.5 text-xs bg-[#070A0F]/90 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>檢視結構熱點藍圖</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <TankBlueprintSvg
                      tank={activeTank}
                      activeSubsystemId={activeSubsystemId}
                      onSelectSubsystem={(id) => setActiveSubsystemId(id)}
                    />
                  )}
                </div>

                {/* Interactive Subsystem Selector & Readout */}
                <div className="border-t border-slate-800 pt-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">核心子系統工程檢視</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeTank.subsystems.map((sub) => {
                        const active = sub.id === activeSubsystem.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              setActiveSubsystemId(sub.id);
                              setVisualMode('blueprint');
                            }}
                            className={`px-2.5 py-1 text-xs font-mono-tabular transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                              active
                                ? 'bg-amber-500/15 border-amber-400/60 text-amber-300'
                                : 'bg-[#070A0F] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                            }`}
                          >
                            {sub.code}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-[#080C13] border border-slate-800/90 p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-tabular text-xs text-amber-400">
                          {activeSubsystem.code}
                        </span>
                        <span className="text-slate-600" aria-hidden="true">
                          /
                        </span>
                        <h3 className="font-display text-base font-semibold text-slate-100">
                          {activeSubsystem.label}
                        </h3>
                      </div>
                      <p className="text-xs text-cyan-300">{activeSubsystem.summary}</p>
                      <p className="text-sm text-slate-300 leading-relaxed pt-1">
                        {activeSubsystem.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4-Column Key Metrics Strip */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-[#0D121B] border border-slate-800 p-4">
                  <p className="text-xs text-slate-400">主砲規格與裝填</p>
                  <p className="font-mono-tabular text-2xl font-bold text-slate-100 mt-1">
                    {activeTank.specs.caliberMm}
                    <span className="text-xs font-normal text-slate-400 ml-1.5">
                      mm L/{activeTank.specs.barrelLengthCalibers}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1.5 font-mono-tabular">
                    {activeTank.specs.autoloader ? '自動裝彈' : '人工裝填'} ·{' '}
                    {activeTank.specs.reloadSeconds.toFixed(1)}s
                  </p>
                </div>

                <div className="bg-[#0D121B] border border-slate-800 p-4">
                  <p className="text-xs text-slate-400">戰鬥全重與推重比</p>
                  <p className="font-mono-tabular text-2xl font-bold text-slate-100 mt-1">
                    {activeTank.specs.combatWeightTons.toFixed(1)}
                    <span className="text-xs font-normal text-slate-400 ml-1.5">t</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1.5 font-mono-tabular">
                    {activeTank.specs.powerToWeight.toFixed(1)} hp/t ·{' '}
                    {activeTank.specs.powerHp.toLocaleString()} hp
                  </p>
                </div>

                <div className="bg-[#0D121B] border border-slate-800 p-4">
                  <p className="text-xs text-slate-400">公路極速與續航</p>
                  <p className="font-mono-tabular text-2xl font-bold text-slate-100 mt-1">
                    {activeTank.specs.maxRoadSpeedKmh}
                    <span className="text-xs font-normal text-slate-400 ml-1.5">km/h</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1.5 font-mono-tabular">
                    航程 {activeTank.specs.operationalRangeKm} km · {activeTank.specs.engineType}
                  </p>
                </div>

                <div className="bg-[#0D121B] border border-slate-800 p-4">
                  <p className="text-xs text-slate-400">2,000m 估算穿深</p>
                  <p className="font-mono-tabular text-2xl font-bold text-cyan-300 mt-1">
                    {activeTank.specs.penetration2000mMm}
                    <span className="text-xs font-normal text-slate-400 ml-1.5">mm RHAe</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1.5 font-mono-tabular">
                    初速 {activeTank.specs.muzzleVelocityMs.toLocaleString()} m/s
                  </p>
                </div>
              </div>

              {/* Split Radar Chart + Technical Dossier */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* Radar Matrix Card */}
                <div className="xl:col-span-5 bg-[#0D121B] border border-slate-800 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-slate-100">
                      戰術性能雷達圖
                    </h2>
                    <Shield className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  </div>

                  <div>
                    <label htmlFor="inline-overlay" className="block text-[11px] text-slate-400 mb-1">
                      即時疊加參考機體（選填）
                    </label>
                    <select
                      id="inline-overlay"
                      value={radarOverlayId}
                      onChange={(e) => setRadarOverlayId(e.target.value)}
                      className="w-full bg-[#070A0F] border border-slate-700 px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus-visible:border-cyan-400"
                    >
                      <option value="">不疊加（僅顯示 {activeTank.designation}）</option>
                      {TANKS_DATABASE.filter((t) => t.id !== activeTank.id).map((t) => (
                        <option key={t.id} value={t.id}>
                          疊加對比：{t.designation} ({t.country})
                        </option>
                      ))}
                    </select>
                  </div>

                  <RadarChartSvg primaryTank={activeTank} secondaryTank={overlayTank} size={300} />
                </div>

                {/* Detailed Engineering Dossier */}
                <div className="xl:col-span-7 bg-[#0D121B] border border-slate-800 p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <h2 className="font-display text-lg font-semibold text-slate-100">
                      機體技術檔案
                    </h2>
                    <div className="flex flex-wrap gap-1 bg-[#070A0F] p-1 border border-slate-800">
                      {[
                        { key: 'firepower', label: '火力系統' },
                        { key: 'armor', label: '裝甲防護' },
                        { key: 'mobility', label: '動力機動' },
                        { key: 'evolution', label: '演進與服役' },
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setDossierTab(tab.key as DossierTab)}
                          className={`px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            dossierTab === tab.key
                              ? 'bg-cyan-500/20 text-cyan-300 font-medium'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {dossierTab === 'firepower' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">主砲型號</p>
                          <p className="font-mono-tabular text-slate-100 mt-1">
                            {activeTank.specs.mainGun}
                          </p>
                        </div>
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">主力穿甲彈種</p>
                          <p className="text-slate-100 mt-1">{activeTank.specs.primaryRound}</p>
                        </div>
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">備彈基數與裝填</p>
                          <p className="font-mono-tabular text-slate-100 mt-1">
                            {activeTank.specs.ammoCapacity} 發 ·{' '}
                            {activeTank.specs.autoloader ? '自動裝彈機' : '人工裝填'}（
                            {activeTank.specs.reloadSeconds.toFixed(1)} 秒）
                          </p>
                        </div>
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">2,000m 穿深 / 初速</p>
                          <p className="font-mono-tabular text-cyan-300 mt-1">
                            {activeTank.specs.penetration2000mMm} mm ·{' '}
                            {activeTank.specs.muzzleVelocityMs.toLocaleString()} m/s
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {activeTank.dossier.firepowerNotes}
                      </p>
                    </div>
                  )}

                  {dossierTab === 'armor' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">砲塔正面抗穿等效估計</p>
                          <p className="font-mono-tabular text-slate-100 mt-1">
                            {activeTank.specs.frontalTurretArmorRhae} mm RHAe
                          </p>
                        </div>
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">車體首上抗穿等效估計</p>
                          <p className="font-mono-tabular text-slate-100 mt-1">
                            {activeTank.specs.frontalHullArmorRhae} mm RHAe
                          </p>
                        </div>
                        <div className="sm:col-span-2 border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">主動與被動防禦整合</p>
                          <p className="text-slate-100 mt-1">{activeTank.specs.apsSystem}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {activeTank.dossier.armorNotes}
                      </p>
                    </div>
                  )}

                  {dossierTab === 'mobility' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">動力引擎型號</p>
                          <p className="text-slate-100 mt-1">{activeTank.specs.engineModel}</p>
                        </div>
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">懸吊減震結構</p>
                          <p className="text-slate-100 mt-1">{activeTank.specs.suspension}</p>
                        </div>
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">車體長 × 寬 × 高</p>
                          <p className="font-mono-tabular text-slate-100 mt-1">
                            {activeTank.specs.lengthM.toFixed(2)}m ×{' '}
                            {activeTank.specs.widthM.toFixed(2)}m ×{' '}
                            {activeTank.specs.heightM.toFixed(2)}m
                          </p>
                        </div>
                        <div className="border border-slate-800/80 bg-[#080C13] p-3">
                          <p className="text-xs text-slate-400">推重比 / 作戰半徑</p>
                          <p className="font-mono-tabular text-cyan-300 mt-1">
                            {activeTank.specs.powerToWeight.toFixed(1)} hp/t ·{' '}
                            {activeTank.specs.operationalRangeKm} km
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {activeTank.dossier.mobilityNotes}
                      </p>
                    </div>
                  )}

                  {dossierTab === 'evolution' && (
                    <div className="space-y-4">
                      <div className="border border-slate-800/80 bg-[#080C13] p-3.5">
                        <p className="text-xs text-slate-400 mb-1.5">主要裝備國家與體系</p>
                        <p className="text-sm text-slate-100">
                          {activeTank.dossier.operators.join(' · ')}
                        </p>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {activeTank.dossier.evolutionNotes}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-800/80 bg-[#070A0F] py-4 px-4 sm:px-6 mt-8">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Vanguard Armor Archive · 世界現役主力戰車公開工程規格與戰術資料庫（僅供學術與軍事模型技術參考）
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsDeployOpen(true)}
              className="text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              GitHub Pages 部署說明與 JSON 匯出
            </button>
          </div>
        </div>
      </footer>

      <DeployModal isOpen={isDeployOpen} onClose={() => setIsDeployOpen(false)} />
    </div>
  );
}
