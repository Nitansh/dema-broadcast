import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Static manifest imports for fast Remotion bundling & deterministic resolution
let defaultManifest = {};
try { defaultManifest = require('../../public/data/cummins_explainer_manifest.json'); } catch (e) { }

let coalindiaManifest = {};
try { coalindiaManifest = require('../../public/data/coalindia_explainer_manifest.json'); } catch (e) { }

let iiflcapsManifest = {};
try { iiflcapsManifest = require('../../public/data/iiflcaps_explainer_manifest.json'); } catch (e) { }

let bluestarcoManifest = {};
try { bluestarcoManifest = require('../../public/data/bluestarco_explainer_manifest.json'); } catch (e) { }

let abbManifest = {};
try { abbManifest = require('../../public/data/abb_explainer_manifest.json'); } catch (e) { }

let waareeManifest = {};
try { waareeManifest = require('../../public/data/waaree_explainer_manifest.json'); } catch (e) { }

let itcManifest = {};
try { itcManifest = require('../../public/data/itc_explainer_manifest.json'); } catch (e) { }

let adanientManifest = {};
try { adanientManifest = require('../../public/data/adanient_explainer_manifest.json'); } catch (e) { }

let cochinshipManifest = {};
try { cochinshipManifest = require('../../public/data/cochinship_explainer_manifest.json'); } catch (e) { }

let goldbeesManifest = {};
try { goldbeesManifest = require('../../public/data/goldbees_explainer_manifest.json'); } catch (e) { }

let bharatforgManifest = {};
try { bharatforgManifest = require('../../public/data/bharatforg_explainer_manifest.json'); } catch (e) { }

let nhpcManifest = {};
try { nhpcManifest = require('../../public/data/nhpc_explainer_manifest.json'); } catch (e) { }

let titanManifest = {};
try { titanManifest = require('../../public/data/titan_explainer_manifest.json'); } catch (e) { }

let hindunilvrManifest = {};
try { hindunilvrManifest = require('../../public/data/hindunilvr_explainer_manifest.json'); } catch (e) { }

let marutiManifest = {};
try { marutiManifest = require('../../public/data/maruti_explainer_manifest.json'); } catch (e) { }

let lenskartManifest = {};
try { lenskartManifest = require('../../public/data/lenskart_explainer_manifest.json'); } catch (e) { }

let geshipManifest = {};
try { geshipManifest = require('../../public/data/geship_explainer_manifest.json'); } catch (e) { }

let liciManifest = {};
try { liciManifest = require('../../public/data/lici_explainer_manifest.json'); } catch (e) { }

let silverbeesManifest = {};
try { silverbeesManifest = require('../../public/data/silverbees_explainer_manifest.json'); } catch (e) { }

let ltimManifest = {};
try { ltimManifest = require('../../public/data/ltim_explainer_manifest.json'); } catch (e) { }

let mindtreeManifest = {};
try { mindtreeManifest = require('../../public/data/mindtree_explainer_manifest.json'); } catch (e) { }

let sagilityManifest = {};
try { sagilityManifest = require('../../public/data/sagility_explainer_manifest.json'); } catch (e) { }

let sunpharmaManifest = {};
try { sunpharmaManifest = require('../../public/data/sunpharma_explainer_manifest.json'); } catch (e) { }

let trentManifest = {};
try { trentManifest = require('../../public/data/trent_explainer_manifest.json'); } catch (e) { }

let tvsmotorManifest = {};
try { tvsmotorManifest = require('../../public/data/tvsmotor_explainer_manifest.json'); } catch (e) { }

let axisbankManifest = {};
try { axisbankManifest = require('../../public/data/axisbank_explainer_manifest.json'); } catch (e) { }

let hmaagroManifest = {};
try { hmaagroManifest = require('../../public/data/hmaagro_explainer_manifest.json'); } catch (e) { }

let bankbarodaManifest = {};
try { bankbarodaManifest = require('../../public/data/bankbaroda_explainer_manifest.json'); } catch (e) { }

let aplapolloManifest = {};
try { aplapolloManifest = require('../../public/data/aplapollo_explainer_manifest.json'); } catch (e) { }

let tvssrichakManifest = {};
try { tvssrichakManifest = require('../../public/data/tvssrichak_explainer_manifest.json'); } catch (e) { }

let lgeindiaManifest = {};
try { lgeindiaManifest = require('../../public/data/lgeindia_explainer_manifest.json'); } catch (e) { }

let relianceManifest = {};
try { relianceManifest = require('../../public/data/reliance_explainer_manifest.json'); } catch (e) { }

let hindpetroManifest = {};
try { hindpetroManifest = require('../../public/data/hindpetro_explainer_manifest.json'); } catch (e) { }

let aegislogManifest = {};
try { aegislogManifest = require('../../public/data/aegislog_explainer_manifest.json'); } catch (e) { }

let ongcManifest = {};
try { ongcManifest = require('../../public/data/ongc_explainer_manifest.json'); } catch (e) { }

const MANIFEST_MAP = {
  reliance: relianceManifest,
  hindpetro: hindpetroManifest,
  hpcl: hindpetroManifest,
  aegislog: aegislogManifest,
  ongc: ongcManifest,
  lgeindia: lgeindiaManifest,
  tvssrichak: tvssrichakManifest,
  aplapollo: aplapolloManifest,
  cummins: defaultManifest,
  cumminsind: defaultManifest,
  coalindia: coalindiaManifest,
  iiflcaps: iiflcapsManifest,
  bluestarco: bluestarcoManifest,
  abb: abbManifest,
  waaree: waareeManifest,
  waareeener: waareeManifest,
  itc: itcManifest,
  adanient: adanientManifest,
  cochinship: cochinshipManifest,
  goldbees: goldbeesManifest,
  bharatforg: bharatforgManifest,
  bharatforge: bharatforgManifest,
  nhpc: nhpcManifest,
  titan: titanManifest,
  hindunilvr: hindunilvrManifest,
  hul: hindunilvrManifest,
  maruti: marutiManifest,
  marutisuzuki: marutiManifest,
  lenskart: lenskartManifest,
  lenskartsolutions: lenskartManifest,
  geship: geshipManifest,
  greateastern: geshipManifest,
  lici: liciManifest,
  lic: liciManifest,
  silverbees: silverbeesManifest,
  silver: silverbeesManifest,
  ltim: ltimManifest,
  ltimindtree: ltimManifest,
  mindtree: mindtreeManifest.symbol ? mindtreeManifest : ltimManifest,
  sagility: sagilityManifest,
  sagilityindia: sagilityManifest,
  sunpharma: sunpharmaManifest,
  sunpharmaceutical: sunpharmaManifest,
  trent: trentManifest,
  tvsmotor: tvsmotorManifest,
  tvs: tvsmotorManifest,
  axisbank: axisbankManifest,
  axis: axisbankManifest,
  hmaagro: hmaagroManifest,
  hma: hmaagroManifest,
  bankbaroda: bankbarodaManifest,
  bob: bankbarodaManifest,
};

import {
  BroadcastEndCard,
  ChannelBug,
  clamp01,
  COLORS,
  easeOutCubic,
  EducationalRibbon,
  FONTS,
  KineticBroadcastCaptions,
  LowerThirdStrap,
  SlantedEndWipe,
  VerticalBandWipe,
} from '../AdaniSuite/SharedNewsPackage';
import { DemaIntro } from '../DemaIntroOutro/DemaIntro';
import { DemaOutro } from '../DemaIntroOutro/DemaOutro';
import brand from '../DemaIntroOutro/brand.json';

export const fmtPrice = (v, fallback = 1000) => {
  if (typeof v === 'number' && !isNaN(v)) return v.toFixed(2);
  if (typeof v === 'string') {
    const n = parseFloat(v.replace(/[^\d.]/g, ''));
    if (!isNaN(n)) return n.toFixed(2);
  }
  return Number(fallback).toFixed(2);
};

export const parseNum = (v, fallback = 1000) => {
  if (typeof v === 'number' && !isNaN(v)) return v;
  if (typeof v === 'string') {
    const n = parseFloat(v.replace(/[^\d.]/g, ''));
    if (!isNaN(n)) return n;
  }
  return fallback;
};

export const getStockManifest = (manifestPath, propManifest) => {
  if (propManifest && propManifest.symbol) return propManifest;
  if (!manifestPath) return defaultManifest;
  const cleanSym = String(manifestPath)
    .replace(/^data\//, '')
    .replace(/_explainer_manifest\.json$/, '')
    .toLowerCase();
  const m = MANIFEST_MAP[cleanSym];
  if (m && m.symbol) return m;

  // DYNAMIC REQUIRE FALLBACK TO PREVENT SILENT CUMMINS HIJACK BUG
  try {
    const dyn = require(`../../public/data/${cleanSym}_explainer_manifest.json`);
    if (dyn && dyn.symbol) return dyn;
  } catch (e) {}

  if (cleanSym && cleanSym !== 'cummins' && cleanSym !== 'cumminsind') {
    console.error(`[CRITICAL] Manifest not found for ${cleanSym}! Refusing to fallback to Cummins India.`);
    return {
      symbol: cleanSym.toUpperCase(),
      name: cleanSym.toUpperCase(),
      cmp: 1000,
      chart_image: `charts/${cleanSym.toUpperCase()}_1D_chart.png`,
      levels: { cmp: 1000, val: 950, poc: 980, d20: 990, d50: 1020, d100: 1050, d200: 1100, vah: 1060 },
      levels_bottom_pct: { cmp: 50, val: 20, poc: 45, d20: 48, d50: 55, d100: 65, d200: 75, vah: 68 },
      cue_frames: [120, 600, 1200, 1800, 2400, 3000],
      chunks: [],
    };
  }

  return defaultManifest;
};

/* =========================================================================
   UNIVERSAL 16:9 WIDESCREEN YOUTUBE EXPLAINER CORE (1920x1080 @ 30fps)
   Full-Spectrum Directional Target Arrows (Live to Low & High)
   Pure Dark Slate Background + Dynamic Mathematical Level Sync
   ========================================================================= */
export const StockYouTubeExplainerCore = ({ manifest: propManifest, manifestPath }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const manifest = getStockManifest(manifestPath, propManifest);

  const cues = manifest.body_cue_frames || [15, 527, 1152, 1647, 2202, 2721];
  const cue0 = cues[0] || 15;
  const cue1 = cues[1] || 527;
  const cue2 = cues[2] || 1152;
  const cue3 = cues[3] || 1647;
  const cue4 = cues[4] || 2202;
  const cue5 = cues[5] || 2721;
  const endWipe = manifest.end_wipe_frame || 3356;
  const showHud = frame >= 10 && frame < endWipe + 8;

  // Active Phase (0 to 5) strictly synced with cue timestamps
  const phase =
    frame < cue1 ? 0 :
      frame < cue2 ? 1 :
        frame < cue3 ? 2 :
          frame < cue4 ? 3 :
            frame < cue5 ? 4 : 5;

  const activeCueStart =
    phase === 0 ? cue0 :
      phase === 1 ? cue1 :
        phase === 2 ? cue2 :
          phase === 3 ? cue3 :
            phase === 4 ? cue4 : cue5;

  // Left-to-Right Glowing Laser Beam Sweep Progress (22 frames = 0.73s)
  const sweepProgress = clamp01((frame - activeCueStart) / 22);

  // Ping pulse cycles
  const pingCycle = 40;
  const pingProgress = ((frame % pingCycle) / pingCycle);
  const pingScale = interpolate(pingProgress, [0, 1], [0.8, 3.6]);
  const pingOpacity = interpolate(pingProgress, [0, 0.25, 1], [0.95, 0.75, 0]);

  // Flash cut opacity at phase transitions
  const flashTimes = [0, cue1, cue2, cue3, cue4, cue5];
  let flashOpacity = 0;
  for (const ft of flashTimes) {
    if (frame >= ft && frame <= ft + 5) {
      flashOpacity = Math.max(flashOpacity, interpolate(frame - ft, [0, 5], [0.55, 0]));
    }
  }

  // Camera Motion (Targeted Deep Zoom directly on the active level being discussed)
  let cameraScale = 1.0;
  let cameraPanX = 0;
  let cameraPanY = 0;

  if (phase === 0) {
    const p0 = clamp01(frame / Math.max(1, cue1));
    cameraScale = interpolate(p0, [0, 1], [1.0, 1.02]);
    cameraPanX = 0;
    cameraPanY = 0;
  } else if (phase === 1) {
    const p1 = clamp01((frame - cue1) / 24);
    cameraScale = interpolate(p1, [0, 1], [1.02, 1.05]);
    cameraPanX = interpolate(p1, [0, 1], [0, -10]);
    cameraPanY = interpolate(p1, [0, 1], [0, -12]);
  } else if (phase === 2) {
    const p2 = clamp01((frame - cue2) / 24);
    cameraScale = interpolate(p2, [0, 1], [1.05, 1.03]);
    cameraPanX = interpolate(p2, [0, 1], [-10, 10]);
    cameraPanY = interpolate(p2, [0, 1], [-12, -5]);
  } else if (phase === 3) {
    const p3 = clamp01((frame - cue3) / 24);
    cameraScale = interpolate(p3, [0, 1], [1.03, 1.04]);
    cameraPanX = interpolate(p3, [0, 1], [10, 12]);
    cameraPanY = interpolate(p3, [0, 1], [-5, 0]);
  } else if (phase === 4) {
    const p4 = clamp01((frame - cue4) / 24);
    // In Phase 4 (Targets), keep scale at 1.0 and panY at 0 so all overhead targets remain 100% visible
    cameraScale = interpolate(p4, [0, 1], [1.04, 1.0]);
    cameraPanX = interpolate(p4, [0, 1], [12, 0]);
    cameraPanY = 0;
  } else {
    const p5 = clamp01((frame - cue5) / Math.max(1, endWipe - cue5));
    cameraScale = 1.0;
    cameraPanX = 0;
    cameraPanY = 0;
  }

  const strapConfig = manifest.strap_config?.[String(phase)] || {
    tabLabel: 'CORE TRADING LAW',
    tabBg: COLORS.gold,
    tabColor: COLORS.ink,
    contextChip: `NSE · ${manifest.symbol || 'STOCK'}`,
    headline: 'BELOW CMP = SUPPORT (RED ARROW) | ABOVE CMP = TARGET (GREEN ARROW)',
    rightSource: `CMP ₹${fmtPrice(manifest.cmp || 1000)}`,
  };

  const watermarkWord = manifest.watermark_words?.[String(phase)] || {
    0: 'UNIVERSAL LAW',
    1: 'ABSORPTION FLOOR',
    2: 'RECLAIMED SUPPORT',
    3: 'INFLECTION HURDLE',
    4: 'TARGET CORRIDOR',
    5: 'MACRO REVERSAL',
  }[phase];

  const chartImg = manifest.chart_image || `charts/${manifest.symbol}_1D_chart.png`;
  
  // Extract technical levels directly from manifest
  const rawLevels = manifest.levels || {};
  const cmpPrice = parseNum(rawLevels.cmp || manifest.cmp, 1000);
  const d20Price = parseNum(rawLevels.d20, cmpPrice * 0.98);
  const d50Price = parseNum(rawLevels.d50, cmpPrice * 0.95);
  const d100Price = parseNum(rawLevels.d100, cmpPrice * 0.92);
  const d200Price = parseNum(rawLevels.d200, cmpPrice * 0.90);
  const pocPrice = parseNum(rawLevels.poc, cmpPrice * 0.96);
  const valPrice = parseNum(rawLevels.val, cmpPrice * 0.91);
  const vahPrice = parseNum(rawLevels.vah, cmpPrice * 1.02);
  const target1Price = parseNum(rawLevels.target1, vahPrice);
  const target2Price = parseNum(rawLevels.target2, target1Price * 1.03);
  const stopPrice = parseNum(rawLevels.stop, d200Price);
  const turnoverCr = rawLevels.turnover_cr || (
    manifest.symbol === 'AXISBANK' ? 3106 :
    manifest.symbol === 'TVSMOTOR' ? 511 :
    manifest.symbol === 'TRENT' ? 408 : 361
  );

  const levels = {
    cmp: cmpPrice,
    d20: d20Price,
    d50: d50Price,
    d100: d100Price,
    d200: d200Price,
    poc: pocPrice,
    val: valPrice,
    vah: vahPrice,
    target1: target1Price,
    target2: target2Price,
    stop: stopPrice,
    turnover_cr: turnoverCr,
  };

  // Adaptive Price-to-Position Mapper
  const allLevelVals = [levels.val, levels.poc, levels.d20, levels.cmp, levels.d50, levels.vah, levels.d100, levels.d200, levels.target1, levels.target2]
    .map((v) => parseNum(v))
    .filter(Boolean);
  const minPrice = Math.min(...allLevelVals) * 0.985;
  const maxPrice = Math.max(...allLevelVals) * 1.015;
  const priceToYPct = (price) => {
    const p = parseNum(price);
    if (maxPrice === minPrice) return 50;
    const norm = (p - minPrice) / (maxPrice - minPrice);
    return Math.max(14, Math.min(86, 16 + norm * 68));
  };

  // Precise verified screen positions from manifest
  const customBottom = manifest.levels_bottom_pct_16x9 || manifest.levels_bottom_pct || {};
  const cmpBottom = customBottom.cmp ?? priceToYPct(levels.cmp);
  const pocBottom = customBottom.poc ?? priceToYPct(levels.poc);
  const valBottom = customBottom.val ?? priceToYPct(levels.val);
  const d20Bottom = customBottom.d20 ?? priceToYPct(levels.d20);
  const d50Bottom = customBottom.d50 ?? priceToYPct(levels.d50);
  const vahBottom = customBottom.vah ?? priceToYPct(levels.vah);
  const d100Bottom = customBottom.d100 ?? priceToYPct(levels.d100);
  const d200Bottom = customBottom.d200 ?? priceToYPct(levels.d200);
  const target1Bottom = customBottom.target1 ?? priceToYPct(levels.target1);
  const target2Bottom = customBottom.target2 ?? Math.min(97, target1Bottom + 8);
  const stopBottom = customBottom.stop ?? d200Bottom;

  // Active level mapping strictly matching captions for each phase
  // Phase 0: Dual arrows (Live -> Support Red & Live -> Target Green)
  // Phase 1: Live -> POC/VAL Red arrow + Volume Surge
  // Phase 2: Live -> 20 DEMA Red arrow
  // Phase 3: Live -> VAH Green arrow
  // Phase 4: Live -> Target 1 & Target 2 Green arrows
  // Phase 5: Live -> Trailing Stop Red arrow
  let phaseTargetLevel = null;
  let phaseSupportLevel = null;

  if (phase === 0) {
    phaseSupportLevel = {
      name: '20 DEMA SUPPORT',
      label: '20 DEMA',
      price: levels.d20,
      bottom: d20Bottom,
      color: '#FE6B3D',
      context: 'DYNAMIC SUPPORT (BELOW LIVE)',
    };
    phaseTargetLevel = {
      name: 'TARGET 1',
      label: 'TARGET 1',
      price: levels.target1,
      bottom: target1Bottom,
      color: '#10B981',
      context: 'UPSIDE TARGET (ABOVE LIVE)',
    };
  } else if (phase === 1) {
    phaseSupportLevel = {
      name: 'POC ACCUMULATION',
      label: 'POC',
      price: levels.poc,
      bottom: pocBottom,
      color: '#F2CF1D',
      context: 'MONTHLY POINT OF CONTROL DEMAND FLOOR',
    };
  } else if (phase === 2) {
    phaseSupportLevel = {
      name: '20 DEMA SUPPORT',
      label: '20 DEMA',
      price: levels.d20,
      bottom: d20Bottom,
      color: '#FE6B3D',
      context: 'PRIMARY DYNAMIC CUSHION',
    };
  } else if (phase === 3) {
    phaseTargetLevel = {
      name: 'VALUE AREA HIGH',
      label: 'VAH',
      price: levels.vah,
      bottom: vahBottom,
      color: '#00E5FF',
      context: 'VALUE AREA HIGH HURDLE / BREAKOUT',
    };
  } else if (phase === 4) {
    phaseTargetLevel = {
      name: 'EXPANSION TARGET 1',
      label: 'TARGET 1',
      price: levels.target1,
      bottom: target1Bottom,
      color: '#10B981',
      context: 'PRIMARY BREAKOUT TARGET',
    };
  } else if (phase === 5) {
    phaseSupportLevel = {
      name: 'TRAILING STOP',
      label: '200 DEMA STOP',
      price: levels.stop,
      bottom: stopBottom,
      color: '#EF4444',
      context: 'MACRO CAPITAL PROTECTION FLOOR',
    };
  }

  // Helper to render an SVG directional arrow with delta pill badge
  const renderArrow = ({
    x1 = 500,
    bottom1 = cmpBottom,
    x2 = 760,
    bottom2,
    isBelow = null,
    label = '',
    price = 0,
    color = null,
    badgeText = '',
    pulseSonar = false,
  }) => {
    // Dynamic determination of whether the target level is below or above CMP
    const isLevelBelow = isBelow !== null ? isBelow : (bottom2 < bottom1);
    const arrowColor = color || (isLevelBelow ? '#FE6B3D' : '#10B981');
    const Y_live = 600 * (1 - bottom1 / 100);
    const Y_level = 600 * (1 - bottom2 / 100);
    const diff = Math.abs(levels.cmp - price);
    const pct = levels.cmp > 0 ? (diff / levels.cmp) * 100 : 0;
    const deltaX = x1 + (x2 - x1) * 0.45;
    const deltaY = Y_live + (Y_level - Y_live) * 0.45;

    return (
      <React.Fragment key={`${label}-${price}`}>
        {/* Precision Target Reticle at Target Point */}
        <div
          style={{
            position: 'absolute',
            left: `${(x2 / 1000) * 100}%`,
            bottom: `${bottom2}%`,
            transform: 'translate(-50%, 50%)',
            pointerEvents: 'none',
            zIndex: 34,
          }}
        >
          {/* Target Reticle Outer Ring */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 26,
              height: 26,
              borderRadius: '50%',
              border: `2px dashed ${arrowColor}`,
              transform: 'translate(-50%, -50%)',
              boxShadow: `0 0 12px ${arrowColor}80`,
            }}
          />
          {/* Target Reticle Center Pip */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              boxShadow: `0 0 8px #FFFFFF, 0 0 14px ${arrowColor}`,
            }}
          />
        </div>

        {/* Level Price Badge Directly Over Target Reticle */}
        <div
          style={{
            position: 'absolute',
            left: `${(x2 / 1000) * 100}%`,
            bottom: `${bottom2}%`,
            transform: 'translate(-50%, -100%) translateY(-14px)',
            backgroundColor: 'rgba(18, 20, 23, 0.96)',
            border: `2px solid ${arrowColor}`,
            borderRadius: 8,
            padding: '4px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: `0 6px 20px rgba(0,0,0,0.85), 0 0 16px ${arrowColor}66`,
            whiteSpace: 'nowrap',
            zIndex: 36,
            pointerEvents: 'none',
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 900, color: arrowColor, letterSpacing: 0.5 }}>
            ◈ {label}
          </span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 900, color: '#FFFFFF', letterSpacing: 0.5 }}>
            ₹{fmtPrice(price)}
          </span>
        </div>

        {/* SVG Directional Line with Marker Arrow */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 33,
          }}
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          {/* Level Guide Trace across right open area */}
          <line
            x1={x1}
            y1={Y_level}
            x2={970}
            y2={Y_level}
            stroke={arrowColor}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeOpacity="0.55"
          />

          {/* Directional Arrow: Starts at Live Price (x1, Y_live) -> points to target (x2, Y_level) */}
          <line
            x1={x1}
            y1={Y_live}
            x2={x2}
            y2={Y_level}
            stroke={arrowColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            markerEnd={isLevelBelow ? 'url(#arrow-red-point)' : 'url(#arrow-green-point)'}
            style={{
              filter: `drop-shadow(0 0 8px ${arrowColor})`,
            }}
          />
        </svg>

        {/* Delta Pill Badge Along Arrow Vector */}
        <div
          style={{
            position: 'absolute',
            left: `${(deltaX / 1000) * 100}%`,
            top: `${(deltaY / 600) * 100}%`,
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'rgba(18, 20, 23, 0.96)',
            border: `1.5px solid ${arrowColor}`,
            borderRadius: 6,
            padding: '4px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            boxShadow: `0 4px 16px rgba(0,0,0,0.85), 0 0 12px ${isLevelBelow ? 'rgba(254,107,61,0.45)' : 'rgba(16,185,129,0.45)'}`,
            zIndex: 35,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 900, color: arrowColor }}>
            {isLevelBelow ? '↘ DOWN' : '↗ UP'}
          </span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 900, color: '#FFFFFF' }}>
            {isLevelBelow ? `-₹${fmtPrice(diff)}` : `+₹${fmtPrice(diff)}`} ({pct.toFixed(2)}%)
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 10,
              fontWeight: 800,
              color: arrowColor,
              backgroundColor: isLevelBelow ? 'rgba(254,107,61,0.18)' : 'rgba(16,185,129,0.18)',
              padding: '2px 5px',
              borderRadius: 4,
            }}
          >
            {badgeText || (isLevelBelow ? 'SUPPORT' : 'TARGET')}
          </span>
        </div>
      </React.Fragment>
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#080A0E',
        overflow: 'hidden',
        fontFamily: FONTS.ui,
      }}
    >
      {/* 1. BACKGROUND GRID & AMBIENT RADIAL LIGHTING */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 45% 45%, rgba(22, 28, 40, 0.70) 0%, rgba(8, 10, 14, 0.98) 85%)',
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(244, 241, 232, 0.05) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.55,
          zIndex: 2,
        }}
      />

      {/* SVG Global Arrowhead Definitions */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <marker
            id="arrow-green-point"
            viewBox="0 0 14 14"
            refX="12"
            refY="7"
            markerWidth="10"
            markerHeight="10"
            orient="auto"
          >
            <path d="M 1 2 L 13 7 L 1 12 Z" fill="#10B981" />
          </marker>
          <marker
            id="arrow-red-point"
            viewBox="0 0 14 14"
            refX="12"
            refY="7"
            markerWidth="10"
            markerHeight="10"
            orient="auto"
          >
            <path d="M 1 2 L 13 7 L 1 12 Z" fill="#FE6B3D" />
          </marker>
        </defs>
      </svg>

      {/* 2. TOP INSTITUTIONAL TELEMETRY HEADER STRAP */}
      {showHud && (
        <div
          style={{
            position: 'absolute',
            top: 18,
            left: 28,
            right: 28,
            height: 58,
            backgroundColor: 'rgba(12, 16, 24, 0.94)',
            backdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(244, 241, 232, 0.14)',
            borderRadius: 12,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 30,
            boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
          }}
        >
          {/* Brand & Market Identity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: COLORS.accent,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.display,
                fontWeight: 900,
                fontSize: 22,
                color: COLORS.ink,
                boxShadow: '0 0 14px rgba(242, 207, 29, 0.5)',
              }}
            >
              D
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                {manifest.name || manifest.symbol}
                <span
                  style={{
                    backgroundColor: 'rgba(244, 241, 232, 0.12)',
                    color: '#F4F1E8',
                    fontFamily: FONTS.mono,
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 4,
                  }}
                >
                  NSE · {manifest.symbol}
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 10,
                  fontWeight: 800,
                  color: COLORS.accent,
                  letterSpacing: '0.12em',
                }}
              >
                DAILY SUPPORT / RESISTANCE & TARGET MASTERCLASS
              </div>
            </div>
          </div>

          {/* Core Trading Law Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(242, 207, 29, 0.12)',
                border: '1px solid rgba(242, 207, 29, 0.35)',
                borderRadius: 6,
                padding: '4px 12px',
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 900,
                color: '#F2CF1D',
                letterSpacing: '0.06em',
              }}
            >
              RULE: BELOW CMP = SUPPORT (RED) | ABOVE CMP = TARGET (GREEN)
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid #10B981',
                padding: '4px 12px',
                borderRadius: 6,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: COLORS.bullish,
                  boxShadow: '0 0 6px #10B981',
                }}
              />
              <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: '#FFFFFF' }}>
                ₹{fmtPrice(levels.cmp)}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 700, color: COLORS.accent }}>
                ACT {phase + 1} / 6
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 700,
                color: COLORS.breaking,
                backgroundColor: 'rgba(254, 107, 61, 0.12)',
                border: '1px solid rgba(254, 107, 61, 0.4)',
                padding: '5px 10px',
                borderRadius: 6,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: COLORS.breaking,
                  boxShadow: '0 0 6px #FE6B3D',
                }}
              />
              LIVE REC
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN WORKSPACE (LEFT CHART + RIGHT TELEMETRY SIDEBAR) */}
      <div
        style={{
          position: 'absolute',
          top: 154,
          left: 28,
          right: 28,
          bottom: 124,
          display: 'flex',
          gap: 20,
          zIndex: 10,
        }}
      >
        {/* LEFT WORKSTATION: HERO TRADINGVIEW CHART CONTAINER (Width: 1390px) */}
        <div
          style={{
            flex: '0 0 1390px',
            position: 'relative',
            borderRadius: 14,
            overflow: 'hidden',
            backgroundColor: '#0C0E12',
            border: '1.5px solid rgba(244, 241, 232, 0.16)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.85)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Chart Display Area with Camera Movement */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              transform: `scale(${cameraScale}) translate(${cameraPanX}px, ${cameraPanY}px)`,
              transformOrigin: 'center center',
              transition: 'transform 0.05s linear',
            }}
          >
            {/* Dark Chart Image */}
            <Img
              src={staticFile(chartImg)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center center',
                opacity: phase === 0 ? 1.0 : 0.88,
              }}
            />

            {/* FOCUS VIGNETTE MASK */}
            {phase > 0 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(5, 7, 10, 0.20)',
                  pointerEvents: 'none',
                  zIndex: 10,
                }}
              />
            )}

            {/* LIVE CMP CONTINUOUS ANCHOR LINE */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: `${cmpBottom}%`,
                height: 2.5,
                backgroundColor: '#10B981',
                boxShadow: '0 0 12px #10B981, 0 0 24px rgba(16, 185, 129, 0.5)',
                zIndex: 20,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 20,
                  bottom: 6,
                  backgroundColor: 'rgba(16, 185, 129, 0.95)',
                  color: '#121417',
                  fontFamily: FONTS.mono,
                  fontSize: 11,
                  fontWeight: 900,
                  padding: '3px 10px',
                  borderRadius: 5,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.7)',
                }}
              >
                ● LIVE CMP: ₹{fmtPrice(levels.cmp)}
              </div>
            </div>

            {/* LIVE PRICE EXPANDING SONAR RADAR BEACON (AT EXACT CANDLE CENTER X=50.0%, Y=cmpBottom) */}
            <div
              style={{
                position: 'absolute',
                left: '50.0%',
                bottom: `${cmpBottom}%`,
                transform: 'translate(-50%, 50%)',
                pointerEvents: 'none',
                zIndex: 32,
              }}
            >
              {/* Outer expanding sonar wave */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  border: '2px solid #10B981',
                  transform: `translate(-50%, -50%) scale(${pingScale * 1.6})`,
                  opacity: pingOpacity * 0.7,
                  boxShadow: '0 0 18px #10B981',
                }}
              />
              {/* Inner primary sonar ping */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: '2.5px solid #10B981',
                  transform: `translate(-50%, -50%) scale(${pingScale})`,
                  opacity: pingOpacity,
                  boxShadow: '0 0 14px #10B981',
                }}
              />
              {/* Solid White/Emerald CMP Beacon Core */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 0 10px #FFFFFF, 0 0 20px #10B981',
                }}
              />
            </div>

            {/* CANDLE TIP LIVE BADGE ANCHORED ABOVE CMP */}
            <div
              style={{
                position: 'absolute',
                left: '50.0%',
                bottom: `${cmpBottom}%`,
                transform: 'translate(-50%, -100%) translateY(-14px)',
                backgroundColor: 'rgba(18, 20, 23, 0.96)',
                border: '1.5px solid #10B981',
                borderRadius: 6,
                padding: '2px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                boxShadow: '0 4px 14px rgba(0,0,0,0.8), 0 0 12px rgba(16, 185, 129, 0.35)',
                whiteSpace: 'nowrap',
                zIndex: 32,
                pointerEvents: 'none',
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 900, color: '#FFFFFF' }}>
                ₹{fmtPrice(levels.cmp)}
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 9,
                  fontWeight: 900,
                  color: '#10B981',
                  backgroundColor: 'rgba(16, 185, 129, 0.18)',
                  padding: '1px 5px',
                  borderRadius: 4,
                }}
              >
                LIVE
              </span>
            </div>

            {/* =========================================================
                DIRECTIONAL TARGET ARROWS & LEVEL HIGHLIGHTS PER PHASE
                ALL TARGETS MAPPED DIRECTLY FROM LIVE CMP (X=500, Y=cmpBottom)
                ========================================================= */}

            {/* PHASE 0: DUAL DIRECTIONAL ARROWS (SUPPORT DOWN RED + TARGET UP GREEN) */}
            {phase === 0 && (
              <>
                {/* Downward Red Arrow to Primary Dynamic Support (Strictly below CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 740,
                  bottom2: d20Bottom < cmpBottom ? d20Bottom : (d50Bottom < cmpBottom ? d50Bottom : valBottom),
                  isBelow: true,
                  label: d20Bottom < cmpBottom ? '20 DEMA SUPPORT' : (d50Bottom < cmpBottom ? '50 DEMA SUPPORT' : 'VAL SUPPORT'),
                  price: d20Bottom < cmpBottom ? levels.d20 : (d50Bottom < cmpBottom ? levels.d50 : levels.val),
                  color: '#FE6B3D',
                  badgeText: 'DYNAMIC SUPPORT',
                })}

                {/* Upward Green Arrow to Target 1 (Mapped from CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 740,
                  bottom2: target1Bottom,
                  isBelow: false,
                  label: 'TARGET 1',
                  price: levels.target1,
                  color: '#10B981',
                  badgeText: 'UPSIDE TARGET',
                })}
              </>
            )}

            {/* PHASE 1: POC ACCUMULATION & VALUE AREA LOW + VOLUME SURGE */}
            {phase === 1 && (
              <>
                {/* Downward Arrow to POC Base (or VAL if POC equals CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 760,
                  bottom2: pocBottom < cmpBottom ? pocBottom : (valBottom < cmpBottom ? valBottom : pocBottom),
                  isBelow: true,
                  label: pocBottom < cmpBottom ? 'MONTHLY POC' : 'VAL DEMAND FLOOR',
                  price: pocBottom < cmpBottom ? levels.poc : levels.val,
                  color: '#F2CF1D',
                  badgeText: 'ACCUMULATION BASE',
                })}

                {/* Glowing Laser Lines for POC and VAL */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: `${pocBottom}%`,
                    height: 4.5,
                    backgroundColor: '#F2CF1D',
                    boxShadow: '0 0 16px #F2CF1D, 0 0 35px #F2CF1D',
                    zIndex: 25,
                    clipPath: `inset(0 ${100 - sweepProgress * 100}% 0 0)`,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: 20,
                      bottom: 8,
                      backgroundColor: 'rgba(242, 207, 29, 0.98)',
                      color: '#121417',
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 900,
                      padding: '4px 12px',
                      borderRadius: 6,
                    }}
                  >
                    ★ POC: ₹{fmtPrice(levels.poc)} [MONTHLY POINT OF CONTROL]
                  </div>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: `${valBottom}%`,
                    height: 3.5,
                    backgroundColor: '#EF4444',
                    boxShadow: '0 0 14px rgba(239, 68, 68, 0.8)',
                    zIndex: 24,
                    clipPath: `inset(0 ${100 - sweepProgress * 100}% 0 0)`,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: 20,
                      bottom: 7,
                      backgroundColor: 'rgba(239, 68, 68, 0.95)',
                      color: '#FFFFFF',
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: 5,
                    }}
                  >
                    VAL: ₹{fmtPrice(levels.val)} [VALUE AREA LOW DEMAND FLOOR]
                  </div>
                </div>

                {/* Prominent Session Volume Surge Overlay at Chart Bottom */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 16,
                    left: 20,
                    backgroundColor: 'rgba(12, 16, 24, 0.95)',
                    border: '1.5px solid #F2CF1D',
                    borderRadius: 8,
                    padding: '8px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    zIndex: 35,
                    boxShadow: '0 6px 24px rgba(0,0,0,0.85), 0 0 18px rgba(242, 207, 29, 0.35)',
                  }}
                >
                  <span style={{ fontSize: 20 }}>⚡</span>
                  <div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 900, color: '#F2CF1D' }}>
                      INSTITUTIONAL VOLUME SURGE: ₹{levels.turnover_cr} CRORE TURNOVER
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 700, color: '#A0AEC0' }}>
                      HEAVY VOLUME ABSORPTION AT POC ₹{fmtPrice(levels.poc)} ABOVE VAL ₹{fmtPrice(levels.val)}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* PHASE 2: 20 DEMA DYNAMIC LEVEL */}
            {phase === 2 && (
              <>
                {/* Arrow to 20 DEMA (Mapped strictly from Live CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 760,
                  bottom2: d20Bottom,
                  label: d20Bottom <= cmpBottom ? '20 DEMA SUPPORT' : '20 DEMA HURDLE',
                  price: levels.d20,
                  color: d20Bottom <= cmpBottom ? '#10B981' : '#FE6B3D',
                  badgeText: d20Bottom <= cmpBottom ? 'DYNAMIC SUPPORT' : 'INFLECTION HURDLE',
                })}

                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: `${d20Bottom}%`,
                    height: 4.5,
                    backgroundColor: '#10B981',
                    boxShadow: '0 0 16px #10B981, 0 0 35px #10B981',
                    zIndex: 25,
                    clipPath: `inset(0 ${100 - sweepProgress * 100}% 0 0)`,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: 20,
                      bottom: 8,
                      backgroundColor: 'rgba(16, 185, 129, 0.98)',
                      color: '#121417',
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 900,
                      padding: '4px 12px',
                      borderRadius: 6,
                    }}
                  >
                    ✔ 20 DEMA: ₹{fmtPrice(levels.d20)} [DYNAMIC TECHNICAL LEVEL]
                  </div>
                </div>
              </>
            )}

            {/* PHASE 3: VALUE AREA HIGH BREAKOUT / HURDLE */}
            {phase === 3 && (
              <>
                {/* Arrow to VAH Hurdle (Mapped strictly from Live CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 760,
                  bottom2: vahBottom,
                  isBelow: levels.cmp >= levels.vah,
                  label: levels.cmp >= levels.vah ? 'VAH BREAKOUT' : 'VAH HURDLE',
                  price: levels.vah,
                  color: '#00E5FF',
                  badgeText: levels.cmp >= levels.vah ? 'BREAKOUT CONFIRMED' : 'INFLECTION HURDLE',
                })}

                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: `${vahBottom}%`,
                    height: 4.5,
                    backgroundColor: '#00E5FF',
                    boxShadow: '0 0 16px #00E5FF, 0 0 35px #00E5FF',
                    zIndex: 25,
                    clipPath: `inset(0 ${100 - sweepProgress * 100}% 0 0)`,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: 20,
                      bottom: 8,
                      backgroundColor: 'rgba(0, 229, 255, 0.98)',
                      color: '#121417',
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 900,
                      padding: '4px 12px',
                      borderRadius: 6,
                    }}
                  >
                    ⚔ VAH: ₹{fmtPrice(levels.vah)} [MONTHLY VALUE AREA HIGH BOUNDARY]
                  </div>
                </div>
              </>
            )}

            {/* PHASE 4: EXPANSION TARGET HIGHWAY (ALL TARGETS MAPPED DIRECTLY FROM LIVE CMP) */}
            {phase === 4 && (
              <>
                {/* Arrow to Target 1 (Mapped directly from Live CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 720,
                  bottom2: target1Bottom,
                  isBelow: false,
                  label: 'TARGET 1',
                  price: levels.target1,
                  color: '#10B981',
                  badgeText: 'PRIMARY TARGET',
                })}

                {/* Arrow to Target 2 (Mapped directly from Live CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 800,
                  bottom2: target2Bottom,
                  isBelow: false,
                  label: 'TARGET 2',
                  price: levels.target2,
                  color: '#22D3EE',
                  badgeText: 'HIGHWAY EXPANSION',
                })}

                {/* Shaded Expansion Target Highway Corridor connecting Target 1 and Target 2 */}
                <div
                  style={{
                    position: 'absolute',
                    left: '52%',
                    right: '16%',
                    bottom: `${Math.min(target1Bottom, target2Bottom)}%`,
                    height: `${Math.abs(target2Bottom - target1Bottom) + 2}%`,
                    backgroundColor: 'rgba(34, 211, 238, 0.08)',
                    border: '1.5px dashed rgba(34, 211, 238, 0.5)',
                    borderRadius: 8,
                    zIndex: 22,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 900,
                      color: '#22D3EE',
                      backgroundColor: 'rgba(12, 16, 24, 0.85)',
                      padding: '2px 10px',
                      borderRadius: 4,
                    }}
                  >
                    TARGET HIGHWAY CORRIDOR (₹{fmtPrice(levels.target1)} ➔ ₹{fmtPrice(levels.target2)})
                  </span>
                </div>
              </>
            )}

            {/* PHASE 5: MACRO RISK MANAGEMENT & 200 DEMA TRAILING STOP */}
            {phase === 5 && (
              <>
                {/* Downward Red Arrow to Trailing Stop (Mapped strictly from Live CMP) */}
                {renderArrow({
                  x1: 500,
                  bottom1: cmpBottom,
                  x2: 760,
                  bottom2: stopBottom,
                  isBelow: true,
                  label: 'TRAILING STOP',
                  price: levels.stop,
                  color: '#EF4444',
                  badgeText: 'CAPITAL DEFENSE FLOOR',
                })}

                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: `${stopBottom}%`,
                    height: 4.5,
                    backgroundColor: '#EF4444',
                    boxShadow: '0 0 16px #EF4444, 0 0 35px #EF4444',
                    zIndex: 25,
                    clipPath: `inset(0 ${100 - sweepProgress * 100}% 0 0)`,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: 20,
                      bottom: 8,
                      backgroundColor: 'rgba(239, 68, 68, 0.98)',
                      color: '#FFFFFF',
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 900,
                      padding: '4px 12px',
                      borderRadius: 6,
                    }}
                  >
                    🛡️ STRICT TRAILING STOP: ₹{fmtPrice(levels.stop)} [CAPITAL PROTECTION FLOOR]
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* RIGHT WORKSTATION: SYNCHRONIZED TELEMETRY SIDEBAR SPOTLIGHT (Width: 470px) */}
        <div
          style={{
            flex: '1 1 auto',
            backgroundColor: 'rgba(12, 16, 24, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: 14,
            border: '1.5px solid rgba(242, 207, 29, 0.35)',
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
          }}
        >
          <div>
            {/* Sidebar Title */}
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 19,
                fontWeight: 900,
                color: '#F2CF1D',
                letterSpacing: '0.08em',
                borderBottom: '1px solid rgba(244, 241, 232, 0.12)',
                paddingBottom: 10,
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              LEVEL MATRIX TELEMETRY
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 11,
                  color: COLORS.muted,
                  fontWeight: 600,
                }}
              >
                1D TECHNICAL STUDY
              </span>
            </div>

            {/* LEVEL CARDS STACK DYNAMICALLY SORTED RELATIVE TO LIVE CMP */}
            {(() => {
              // Mathematical Classification relative to Live CMP
              const allLevels = [
                { key: 'target2', name: 'Target 2 (Highway)', price: levels.target2, color: '#22D3EE', phaseMatch: phase === 4 },
                { key: 'target1', name: 'Target 1 (Breakout)', price: levels.target1, color: '#10B981', phaseMatch: phase === 4 || phase === 0 },
                { key: 'vah', name: 'VAH (Supply Ceiling)', price: levels.vah, color: '#00E5FF', phaseMatch: phase === 3 },
                { key: 'd20', name: '20 DEMA (Dynamic Cushion)', price: levels.d20, color: '#10B981', phaseMatch: phase === 2 || phase === 0 },
                { key: 'poc', name: 'POC (Point of Control)', price: levels.poc, color: '#F2CF1D', phaseMatch: phase === 1 },
                { key: 'd50', name: '50 DEMA (Moving Avg)', price: levels.d50, color: '#F59E0B', phaseMatch: false },
                { key: 'd100', name: '100 DEMA (Institutional)', price: levels.d100, color: '#FB7185', phaseMatch: false },
                { key: 'd200', name: '200 DEMA (Macro Baseline)', price: levels.d200, color: '#EF4444', phaseMatch: phase === 5 },
                { key: 'val', name: 'VAL (Value Area Low)', price: levels.val, color: '#DC2626', phaseMatch: phase === 1 },
              ];

              const aboveCmp = allLevels.filter(l => l.price > levels.cmp).sort((a, b) => b.price - a.price);
              const belowCmp = allLevels.filter(l => l.price <= levels.cmp).sort((a, b) => b.price - a.price);

              const renderLevelCard = (item) => {
                const diff = Math.abs(levels.cmp - item.price);
                const pct = levels.cmp > 0 ? (diff / levels.cmp) * 100 : 0;
                const isAbove = item.price > levels.cmp;
                const isLit = item.phaseMatch;

                return (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '6px 12px',
                      borderRadius: 6,
                      backgroundColor: isLit ? `${item.color}26` : 'rgba(244, 241, 232, 0.03)',
                      border: isLit ? `2px solid ${item.color}` : '1px solid rgba(244, 241, 232, 0.06)',
                      boxShadow: isLit ? `0 0 16px ${item.color}44` : 'none',
                      transform: isLit ? 'scale(1.03)' : 'scale(1.0)',
                      opacity: phase === 0 || isLit ? 1.0 : 0.40,
                      marginBottom: 4,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 700, color: isLit ? item.color : '#FFFFFF' }}>
                      {isLit ? '◈ ' : ''}{item.name}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: isAbove ? '#10B981' : '#FE6B3D', fontWeight: 700 }}>
                        {isAbove ? `+${pct.toFixed(2)}%` : `-${pct.toFixed(2)}%`}
                      </span>
                      <span style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 900, color: isLit ? '#FFFFFF' : item.color }}>
                        ₹{fmtPrice(item.price)}
                      </span>
                    </div>
                  </div>
                );
              };

              return (
                <>
                  {/* 1. UPSIDE TARGETS (ABOVE CMP) */}
                  <div style={{ marginBottom: 8 }}>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 10,
                        fontWeight: 800,
                        color: '#10B981',
                        letterSpacing: '0.08em',
                        marginBottom: 4,
                      }}
                    >
                      ▲ UPSIDE TARGETS (ABOVE CMP)
                    </div>
                    {aboveCmp.map(renderLevelCard)}
                  </div>

                  {/* 2. ACTIVE PIVOT (CMP) - ALWAYS PROMINENT */}
                  <div
                    style={{
                      backgroundColor: 'rgba(16, 185, 129, 0.20)',
                      border: '1.5px solid #10B981',
                      borderRadius: 8,
                      padding: '8px 14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      margin: '8px 0',
                      boxShadow: '0 0 16px rgba(16, 185, 129, 0.3)',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 800, color: '#10B981' }}>
                        ● CMP CURRENT PIVOT
                      </div>
                      <div style={{ fontFamily: FONTS.ui, fontSize: 10, color: COLORS.muted }}>
                        Active Boundary Pivot
                      </div>
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 900, color: '#FFFFFF' }}>
                      ₹{fmtPrice(levels.cmp)}
                    </div>
                  </div>

                  {/* 3. DYNAMIC SUPPORTS (BELOW CMP) */}
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 10,
                        fontWeight: 800,
                        color: '#FE6B3D',
                        letterSpacing: '0.08em',
                        marginBottom: 4,
                      }}
                    >
                      ▼ DYNAMIC SUPPORTS (BELOW CMP)
                    </div>
                    {belowCmp.map(renderLevelCard)}
                  </div>
                </>
              );
            })()}
          </div>

          {/* CONFIRMATION GAUGES (BOTTOM OF SIDEBAR) */}
          <div
            style={{
              borderTop: '1px solid rgba(244, 241, 232, 0.12)',
              paddingTop: 10,
              marginTop: 8,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 800,
                color: COLORS.accent,
                marginBottom: 6,
              }}
            >
              DIRECTIONAL CONFIRMATION
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.muted }}>
                Session Turnover:
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 800, color: '#F2CF1D' }}>
                ₹{levels.turnover_cr} CR
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.muted }}>
                Target Highway:
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 800, color: '#22D3EE' }}>
                ₹{fmtPrice(levels.target1)} ➔ ₹{fmtPrice(levels.target2)}
              </span>
            </div>

            {/* Mini Progress Ratio Bar */}
            <div
              style={{
                height: 6,
                borderRadius: 3,
                backgroundColor: 'rgba(244, 241, 232, 0.1)',
                overflow: 'hidden',
                display: 'flex',
              }}
            >
              <div style={{ width: '78%', backgroundColor: '#10B981' }} />
              <div style={{ width: '22%', backgroundColor: '#EF4444' }} />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: FONTS.mono,
                fontSize: 9,
                color: COLORS.muted,
                marginTop: 4,
              }}
            >
              <span>INSTITUTIONAL BUY: 78%</span>
              <span>SELL: 22%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. WIDESCREEN KINETIC KARAOKE CAPTIONS */}
      {showHud && (
        <KineticBroadcastCaptions
          chunks={manifest.body_chunks || manifest.chunks}
          frame={frame}
          fps={fps}
          vertical={false}
          top={86}
        />
      )}

      {/* 5. BOTTOM DUAL-RAIL LOWER THIRD STRAP */}
      {showHud && (
        <LowerThirdStrap
          tabLabel={strapConfig.tabLabel}
          tabBg={strapConfig.tabBg}
          tabColor={strapConfig.tabColor}
          contextChip={strapConfig.contextChip}
          headline={strapConfig.headline}
          rightSource={strapConfig.rightSource}
        />
      )}

      {/* 6. SLANTED END WIPE AT OUTRO BOUNDARY */}
      {frame >= endWipe && (
        <SlantedEndWipe progress={(frame - endWipe) / 12} />
      )}
    </AbsoluteFill>
  );
};

/* =========================================================================
   16:9 3-ACT EXPLAINER WRAPPER: DEMA INTRO (3.5s) + BODY + DEMA OUTRO (5.0s)
   ========================================================================= */
export const StockYouTubeExplainer16x9 = (props) => {
  const manifest = getStockManifest(props.manifestPath, props.manifest);

  const introFrames = manifest.intro_frames || 105;
  const bodyFrames = manifest.body_frames || 3401;
  const outroFrames = manifest.outro_frames || 150;

  const audioFile = manifest.audio_file ? `audio/${manifest.audio_file}` : null;

  return (
    <>
      {audioFile && <Audio src={staticFile(audioFile)} />}
      <Series>
        <Series.Sequence durationInFrames={introFrames}>
          <DemaIntro brand={brand} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={bodyFrames}>
          <StockYouTubeExplainerCore manifest={manifest} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={outroFrames}>
          <DemaOutro brand={brand} showGuides={false} />
        </Series.Sequence>
      </Series>
    </>
  );
};
