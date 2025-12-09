// ---------------------
// SIMPLE SAMPLE DATA
// ---------------------

const sampleDatasets = {
  healthcare: {
    default: `Case001,Intake,Agent,10,US
Case001,Clinical Review,Nurse,25,US
Case001,Coding,Specialist,15,US
Case001,Payment,Processor,12,US
Case002,Intake,Agent,9,US
Case002,Clinical Review,Nurse,40,India
Case002,Coding,Specialist,18,India
Case002,Payment,Processor,15,India
Case003,Intake,Agent,11,UK
Case003,Clinical Review,Nurse,22,UK
Case003,Coding,Specialist,13,UK
Case003,Payment,Processor,11,UK`,
    high_variation: `Case010,Intake,Agent,8,US
Case010,Clinical Review,Nurse,30,US
Case010,Payment,Processor,15,US
Case011,Intake,Agent,9,India
Case011,Manual Docs Follow-up,Agent,25,India
Case011,Clinical Review,Nurse,45,India
Case011,Payment,Processor,20,India
Case012,Intake,Agent,10,UK
Case012,Clinical Review,Nurse,22,UK
Case012,Quality Review,QA,15,UK
Case012,Payment,Processor,12,UK`,
    sla_risk: `Case020,Intake,Agent,10,US
Case020,Clinical Review,Nurse,60,US
Case020,Coding,Specialist,25,US
Case020,Payment,Processor,15,US
Case021,Intake,Agent,8,US
Case021,Clinical Review,Nurse,55,US
Case021,Coding,Specialist,20,US
Case021,Payment,Processor,18,US`
  },
  insurance: {
    default: `Case100,First Notice of Loss,Contact Center,12,US
Case100,Claim Setup,Claims Associate,18,US
Case100,Coverage Verification,Analyst,20,US
Case100,Settlement,Adjuster,25,US
Case101,First Notice of Loss,Contact Center,9,India
Case101,Claim Setup,Claims Associate,25,India
Case101,Coverage Verification,Analyst,22,India
Case101,Settlement,Adjuster,28,India`,
    high_variation: `Case110,First Notice of Loss,Contact Center,13,US
Case110,Claim Setup,Claims Associate,20,US
Case110,Settlement,Adjuster,30,US
Case111,First Notice of Loss,Contact Center,10,India
Case111,Manual Forms Collection,Back Office,30,India
Case111,Claim Setup,Claims Associate,25,India
Case111,Coverage Verification,Analyst,24,India
Case111,Settlement,Adjuster,35,India`,
    sla_risk: `Case120,First Notice of Loss,Contact Center,11,US
Case120,Claim Setup,Claims Associate,35,US
Case120,Coverage Verification,Analyst,40,US
Case120,Settlement,Adjuster,30,US`
  },
  finance: {
    default: `Case200,Application Capture,Agent,15,US
Case200,Document Collection,Back Office,35,US
Case200,Credit Check,System,10,US
Case200,Underwriting,Officer,40,US
Case200,Disbursement,Ops,20,US
Case201,Application Capture,Agent,12,India
Case201,Document Collection,Back Office,45,India
Case201,Credit Check,System,9,India
Case201,Underwriting,Officer,50,India
Case201,Disbursement,Ops,22,India`,
    high_variation: `Case210,Application Capture,Agent,12,US
Case210,Credit Check,System,9,US
Case210,Underwriting,Officer,45,US
Case210,Disbursement,Ops,20,US
Case211,Application Capture,Agent,14,India
Case211,Manual KYC Review,Back Office,35,India
Case211,Document Collection,Back Office,30,India
Case211,Credit Check,System,11,India
Case211,Underwriting,Officer,55,India
Case211,Disbursement,Ops,25,India`,
    sla_risk: `Case220,Application Capture,Agent,13,US
Case220,Document Collection,Back Office,60,US
Case220,Credit Check,System,11,US
Case220,Underwriting,Officer,70,US
Case220,Disbursement,Ops,25,US`
  },
  customer_service: {
    default: `Case300,Ticket Logged,Agent,5,US
Case300,Initial Triage,Agent,10,US
Case300,Level 2 Review,L2 Support,25,US
Case300,Resolution,Agent,15,US
Case301,Ticket Logged,Agent,4,India
Case301,Initial Triage,Agent,9,India
Case301,Resolution,Agent,20,India`,
    high_variation: `Case310,Ticket Logged,Agent,5,US
Case310,Initial Triage,Agent,10,US
Case310,Level 2 Review,L2 Support,30,US
Case310,Resolution,Agent,15,US
Case311,Ticket Logged,Agent,4,India
Case311,Level 2 Review,L2 Support,45,India
Case311,Resolution,Agent,20,India`,
    sla_risk: `Case320,Ticket Logged,Agent,6,US
Case320,Initial Triage,Agent,15,US
Case320,Level 2 Review,L2 Support,60,US
Case320,Resolution,Agent,25,US`
  },
  hr: {
    default: `Case400,Offer Accepted,Recruiter,5,US
Case400,Document Collection,HR,30,US
Case400,Background Check,Vendor,40,US
Case400,IT Provisioning,IT,20,US
Case400,Day 1 Orientation,HR,30,US
Case401,Offer Accepted,Recruiter,4,India
Case401,Document Collection,HR,35,India
Case401,Background Check,Vendor,45,India
Case401,IT Provisioning,IT,25,India
Case401,Day 1 Orientation,HR,35,India`,
    high_variation: `Case410,Offer Accepted,Recruiter,5,US
Case410,Document Collection,HR,25,US
Case410,Background Check,Vendor,35,US
Case410,Day 1 Orientation,HR,30,US
Case411,Offer Accepted,Recruiter,4,India
Case411,Manual Forms Collection,HR,35,India
Case411,Document Collection,HR,30,India
Case411,Background Check,Vendor,45,India
Case411,IT Provisioning,IT,25,India
Case411,Day 1 Orientation,HR,35,India`,
    sla_risk: `Case420,Offer Accepted,Recruiter,5,US
Case420,Document Collection,HR,60,US
Case420,Background Check,Vendor,70,US
Case420,IT Provisioning,IT,35,US
Case420,Day 1 Orientation,HR,40,US`
  }
};

// ---------------------
// DOM ELEMENTS
// ---------------------

const verticalSelect = document.getElementById("vertical");
const scenarioSelect = document.getElementById("scenario");
const goalButtons = document.querySelectorAll(".pill");
const logInput = document.getElementById("logInput");
const loadSampleBtn = document.getElementById("loadSampleBtn");
const clearBtn = document.getElementById("clearBtn");
const analyzeBtn = document.getElementById("analyzeBtn");
const processMapDiv = document.getElementById("processMap");
const variantsContainer = document.getElementById("variantsContainer");
const aiSuggestionsContainer = document.getElementById("aiSuggestions");
const caseCountChip = document.getElementById("caseCountChip");
const kpiRow = document.getElementById("kpiRow");

// NEW: extra DOM elements for region comparison & LLM stub
const regionToggle = document.getElementById("regionToggle");
const regionCompareBody = document.getElementById("regionCompareBody");
const llmExplainBtn = document.getElementById("llmExplainBtn");
const llmNarrativeDiv = document.getElementById("llmNarrative");

// NEW: file input
const fileInput = document.getElementById("fileInput");

let currentGoal = "balanced";

// NEW: to reuse analysis + region summary for extra features
let lastAnalysis = null;
let lastRegionSummary = null;

// ---------------------
// EVENT HANDLERS
// ---------------------

goalButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    goalButtons.forEach(function (b) {
      b.classList.remove("pill-active");
    });
    btn.classList.add("pill-active");
    currentGoal = btn.dataset.goal;
  });
});

if (loadSampleBtn) {
  loadSampleBtn.addEventListener("click", function () {
    const vertical = verticalSelect.value;
    const scenario = scenarioSelect.value;
    const config = sampleDatasets[vertical];
    const dataset = config ? config[scenario] : null;

    if (dataset) {
      logInput.value = dataset;
    } else {
      logInput.value = "No sample data available for this combination.";
    }
  });
}

if (fileInput) {
  fileInput.addEventListener("change", function (e) {
    const files = e.target.files;
    if (!files || !files.length) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onload = function (evt) {
      const text = evt.target.result;
      if (text) {
        logInput.value = String(text).trim();
      }
    };
    reader.readAsText(file);
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", function () {
    logInput.value = "";
    renderEmptyOutputs();
    lastAnalysis = null;
    lastRegionSummary = null;
    resetRegionComparison();
    resetLlmNarrative();
  });
}

if (analyzeBtn) {
  analyzeBtn.addEventListener("click", function () {
    const raw = logInput.value.trim();
    if (!raw) {
      alert("Please paste event logs or load sample data.");
      return;
    }

    const rows = parseLog(raw);
    if (!rows.length) {
      alert("Unable to parse the data. Please check the format.");
      return;
    }

    const analysis = analyzeRows(rows); // core analysis unchanged
    lastAnalysis = analysis;
    lastRegionSummary = buildRegionSummary(rows);

    renderOutputs(analysis);

    if (regionToggle && regionToggle.checked) {
      renderRegionComparison(lastRegionSummary);
    } else {
      resetRegionComparison();
    }
    resetLlmNarrative();
  });
}

// region toggle handler
if (regionToggle) {
  regionToggle.addEventListener("change", function () {
    if (!regionToggle.checked) {
      resetRegionComparison();
      return;
    }
    if (!lastRegionSummary) {
      regionCompareBody.innerHTML =
        '<p class="placeholder">Run analysis to see per-region comparison.</p>';
      return;
    }
    renderRegionComparison(lastRegionSummary);
  });
}

// LLM narrative stub handler
if (llmExplainBtn) {
  llmExplainBtn.addEventListener("click", function () {
    if (!lastAnalysis) {
      llmNarrativeDiv.innerHTML =
        '<p class="placeholder">Run analysis first, then generate the AI narrative.</p>';
      return;
    }
    const narrative = buildLlmStubNarrative(lastAnalysis, lastRegionSummary);
    llmNarrativeDiv.innerHTML =
      '<p>' + narrative.replace(/\n/g, "<br>") + "</p>" +
      '<p class="hint">[In production, this section would be generated by an LLM using EXL-specific prompts, client KPIs, and domain context.]</p>';
  });
}

// ---------------------
// CORE LOGIC
// ---------------------

function parseLog(text) {
  const lines = text
    .split("\n")
    .map(function (l) {
      return l.trim();
    })
    .filter(function (l) {
      return l;
    });

  const rows = [];

  lines.forEach(function (line) {
    const parts = line.split(",").map(function (p) {
      return p.trim();
    });
    if (parts.length < 5) return;

    const caseId = parts[0];
    const step = parts[1];
    const role = parts[2];
    const durationStr = parts[3];
    const region = parts[4];

    const duration = Number(durationStr);

    if (!caseId || !step || isNaN(duration)) return;

    rows.push({
      caseId: caseId,
      step: step,
      role: role,
      duration: duration,
      region: region
    });
  });

  return rows;
}

function analyzeRows(rows) {
  const stepStats = {};
  const caseMap = {};

  rows.forEach(function (r) {
    if (!stepStats[r.step]) {
      stepStats[r.step] = {
        totalDuration: 0,
        count: 0,
        roles: new Set(),
        regions: new Set()
      };
    }
    stepStats[r.step].totalDuration += r.duration;
    stepStats[r.step].count += 1;
    stepStats[r.step].roles.add(r.role);
    stepStats[r.step].regions.add(r.region);

    if (!caseMap[r.caseId]) caseMap[r.caseId] = [];
    caseMap[r.caseId].push(r);
  });

  const orderedSteps = Object.keys(stepStats)
    .map(function (step) {
      const stats = stepStats[step];
      return {
        step: step,
        avgDuration: stats.totalDuration / stats.count,
        count: stats.count,
        roles: Array.from(stats.roles),
        regions: Array.from(stats.regions)
      };
    })
    .sort(function (a, b) {
      return a.step > b.step ? 1 : -1;
    });

  const variantCount = {};
  const regionCount = {};
  let totalDurationAllCases = 0;
  let totalCases = 0;

  Object.keys(caseMap).forEach(function (caseId) {
    const events = caseMap[caseId];

    events.sort(function (a, b) {
      return a.duration - b.duration;
    });
    const path = events
      .map(function (e) {
        return e.step;
      })
      .join(" → ");
    variantCount[path] = (variantCount[path] || 0) + 1;
    totalCases++;

    const caseRegions = new Set(
      events.map(function (e) {
        return e.region;
      })
    );
    caseRegions.forEach(function (reg) {
      regionCount[reg] = (regionCount[reg] || 0) + 1;
    });

    const caseDuration = events.reduce(function (acc, e) {
      return acc + e.duration;
    }, 0);
    totalDurationAllCases += caseDuration;
  });

  const variants = Object.keys(variantCount)
    .map(function (path) {
      const count = variantCount[path];
      return {
        path: path,
        count: count,
        share: (count / totalCases) * 100
      };
    })
    .sort(function (a, b) {
      return b.count - a.count;
    });

  const avgCaseDuration =
    totalCases > 0 ? totalDurationAllCases / totalCases : 0;

  const kpis = buildKpis(orderedSteps, avgCaseDuration, variants, regionCount);
  const suggestions = buildSuggestions(
    orderedSteps,
    variants,
    avgCaseDuration,
    currentGoal
  );

  return {
    orderedSteps: orderedSteps,
    variants: variants,
    kpis: kpis,
    suggestions: suggestions,
    totalCases: totalCases
  };
}

function buildKpis(steps, avgCaseDuration, variants, regionCount) {
  const maxStep = steps.reduce(
    function (acc, s) {
      return s.avgDuration > acc.avgDuration ? s : acc;
    },
    steps[0] || { step: "-", avgDuration: 0 }
  );

  const numRegions = Object.keys(regionCount).length;

  return [
    {
      label: "Avg end-to-end time",
      value: avgCaseDuration.toFixed(1) + " min"
    },
    {
      label: "Slowest step",
      value:
        maxStep && maxStep.step !== "-"
          ? maxStep.step + " (" + maxStep.avgDuration.toFixed(1) + " min)"
          : "N/A"
    },
    {
      label: "Variants detected",
      value: variants.length
    },
    {
      label: "Regions in flow",
      value: numRegions || "N/A"
    }
  ];
}

function buildSuggestions(steps, variants, avgCaseDuration, goal) {
  const suggestions = [];
  const slowSteps = steps.filter(function (s) {
    return s.avgDuration > 30;
  });
  const moderateSteps = steps.filter(function (s) {
    return s.avgDuration > 15 && s.avgDuration <= 30;
  });

  const hasVariation = variants.length > 1;

  if (slowSteps.length) {
    const slowLabel = slowSteps
      .map(function (s) {
        return s.step;
      })
      .join(", ");
    suggestions.push({
      type: "Automation candidate",
      text:
        "Steps " +
        slowLabel +
        " are driving major cycle time (>30 min). Explore automation or assisted decisioning here.",
      tag: "High impact"
    });
  }

  if (hasVariation) {
    suggestions.push({
      type: "Standardization",
      text:
        "Detected " +
        variants.length +
        " different path variants. Use this view to co-create a standard global blueprint and define golden path vs. local exceptions.",
      tag: "Consistency"
    });
  }

  if (goal === "sla" && avgCaseDuration > 60) {
    suggestions.push({
      type: "SLA risk",
      text:
        "Average end-to-end time is " +
        avgCaseDuration.toFixed(1) +
        " minutes, which looks risky for tight SLAs. Prioritize re-engineering of top 2 slowest steps and introduce proactive escalations.",
      tag: "SLA"
    });
  }

  if (goal === "cost" && moderateSteps.length) {
    const modLabel = moderateSteps
      .map(function (s) {
        return s.step;
      })
      .join(", ");
    suggestions.push({
      type: "Cost optimization",
      text:
        "Steps " +
        modLabel +
        " are mid-complexity, mid-duration candidates. Consider shifting to lower-cost locations or using digital-first channels.",
      tag: "Cost"
    });
  }

  if (!suggestions.length) {
    suggestions.push({
      type: "Healthy flow",
      text:
        "This flow looks relatively efficient. Use the process map for continuous monitoring and early anomaly detection.",
      tag: "Monitoring"
    });
  }

  return suggestions;
}

// ---------------------
// RENDERING
// ---------------------

function renderEmptyOutputs() {
  processMapDiv.className = "process-map-empty";
  processMapDiv.innerHTML =
    '<p>Run analysis to see the discovered workflow steps.</p>';

  variantsContainer.innerHTML =
    '<p class="placeholder">Path variants will appear here.</p>';
  aiSuggestionsContainer.innerHTML =
    '<p class="placeholder">AI recommendations will appear here.</p>';
  caseCountChip.textContent = "0 cases";
  kpiRow.innerHTML = "";
}

function renderOutputs(analysis) {
  renderProcessMap(analysis.orderedSteps);
  renderVariants(analysis.variants);
  renderSuggestions(analysis.suggestions);
  renderKpis(analysis.kpis);
  caseCountChip.textContent =
    analysis.totalCases +
    " case" +
    (analysis.totalCases === 1 ? "" : "s");
}

function renderProcessMap(steps) {
  if (!steps.length) {
    renderEmptyOutputs();
    return;
  }

  processMapDiv.className = "process-map";
  processMapDiv.innerHTML = "";

  const maxDuration = Math.max.apply(
    null,
    steps.map(function (s) {
      return s.avgDuration;
    }).concat([1])
  );

  steps.forEach(function (s, idx) {
    const node = document.createElement("div");
    node.className = "step-node";

    const title = document.createElement("div");
    title.className = "step-node-title";
    title.textContent = s.step;

    const meta = document.createElement("div");
    meta.className = "step-node-meta";
    meta.textContent =
      s.avgDuration.toFixed(1) + " min · " + s.count + " events";

    const bar = document.createElement("div");
    bar.className = "step-node-bar";

    const barInner = document.createElement("div");
    barInner.className = "step-node-bar-inner";
    barInner.style.width =
      Math.max(15, (s.avgDuration / maxDuration) * 100) + "%";

    bar.appendChild(barInner);
    node.appendChild(title);
    node.appendChild(meta);
    node.appendChild(bar);

    processMapDiv.appendChild(node);

    if (idx < steps.length - 1) {
      const connector = document.createElement("div");
      connector.className = "connector";
      connector.innerHTML = "➜";
      processMapDiv.appendChild(connector);
    }
  });
}

function renderVariants(variants) {
  variantsContainer.innerHTML = "";

  if (!variants.length) {
    variantsContainer.innerHTML =
      '<p class="placeholder">No variants detected.</p>';
    return;
  }

  variants.forEach(function (v, idx) {
    const item = document.createElement("div");
    item.className = "variant-item";

    const header = document.createElement("div");
    header.className = "variant-header";

    const title = document.createElement("span");
    title.textContent = "Variant " + (idx + 1);

    const share = document.createElement("span");
    share.textContent = v.share.toFixed(1) + "% of cases";

    header.appendChild(title);
    header.appendChild(share);

    const path = document.createElement("div");
    path.className = "variant-path";
    path.textContent = v.path;

    item.appendChild(header);
    item.appendChild(path);
    variantsContainer.appendChild(item);
  });
}

function renderSuggestions(suggestions) {
  aiSuggestionsContainer.innerHTML = "";

  suggestions.forEach(function (s) {
    const item = document.createElement("div");
    item.className = "suggestion-item";

    const header = document.createElement("div");
    header.className = "variant-header";

    const type = document.createElement("span");
    type.textContent = s.type;

    const tag = document.createElement("span");
    tag.className = "suggestion-tag";
    tag.textContent = s.tag;

    header.appendChild(type);
    header.appendChild(tag);

    const text = document.createElement("div");
    text.className = "variant-path";
    text.textContent = s.text;

    item.appendChild(header);
    item.appendChild(text);
    aiSuggestionsContainer.appendChild(item);
  });
}

function renderKpis(kpis) {
  kpiRow.innerHTML = "";
  kpis.forEach(function (k) {
    const pill = document.createElement("div");
    pill.className = "kpi-pill";
    pill.innerHTML = "<strong>" + k.label + ":</strong> " + k.value;
    kpiRow.appendChild(pill);
  });
}

// ---------------------
// REGION COMPARISON
// ---------------------

function buildRegionSummary(rows) {
  if (!rows || !rows.length) return null;

  const byRegion = {};

  rows.forEach(function (r) {
    if (!byRegion[r.region]) {
      byRegion[r.region] = {
        cases: {},
        stepStats: {}
      };
    }
    const reg = byRegion[r.region];

    if (!reg.cases[r.caseId]) {
      reg.cases[r.caseId] = [];
    }
    reg.cases[r.caseId].push(r);

    if (!reg.stepStats[r.step]) {
      reg.stepStats[r.step] = {
        totalDuration: 0,
        count: 0
      };
    }
    reg.stepStats[r.step].totalDuration += r.duration;
    reg.stepStats[r.step].count += 1;
  });

  const summary = [];

  Object.keys(byRegion).forEach(function (region) {
    const reg = byRegion[region];
    const caseEntries = Object.keys(reg.cases).map(function (id) {
      return reg.cases[id];
    });
    const numCases = caseEntries.length || 0;

    let totalDur = 0;
    const variantSet = new Set();

    caseEntries.forEach(function (events) {
      const path = events
        .slice()
        .sort(function (a, b) {
          return a.duration - b.duration;
        })
        .map(function (e) {
          return e.step;
        })
        .join(" → ");
      variantSet.add(path);
      const caseDur = events.reduce(function (acc, e) {
        return acc + e.duration;
      }, 0);
      totalDur += caseDur;
    });

    const avgCaseDuration = numCases ? totalDur / numCases : 0;

    let slowestStep = "-";
    let slowestDuration = 0;
    Object.keys(reg.stepStats).forEach(function (step) {
      const stats = reg.stepStats[step];
      const avg = stats.totalDuration / stats.count;
      if (avg > slowestDuration) {
        slowestDuration = avg;
        slowestStep = step;
      }
    });

    summary.push({
      region: region,
      numCases: numCases,
      avgCaseDuration: avgCaseDuration,
      slowestStep: slowestStep,
      slowestDuration: slowestDuration,
      variantsCount: variantSet.size
    });
  });

  summary.sort(function (a, b) {
    return b.avgCaseDuration - a.avgCaseDuration;
  });

  return summary;
}

function renderRegionComparison(regionSummary) {
  if (!regionSummary || !regionSummary.length) {
    regionCompareBody.innerHTML =
      '<p class="placeholder">No regional information available for this dataset.</p>';
    return;
  }

  const container = document.createElement("div");
  container.className = "region-grid";

  regionSummary.forEach(function (r, index) {
    const item = document.createElement("div");
    item.className = "region-item";

    const header = document.createElement("div");
    header.className = "region-item-title";

    const name = document.createElement("strong");
    name.textContent = r.region;

    const badge = document.createElement("span");
    badge.textContent =
      r.numCases + " case" + (r.numCases === 1 ? "" : "s");

    header.appendChild(name);
    header.appendChild(badge);

    const body = document.createElement("div");
    body.className = "region-item-kpis";
    body.innerHTML =
      "Avg: " +
      r.avgCaseDuration.toFixed(1) +
      " min<br>" +
      "Slowest: " +
      r.slowestStep +
      " (" +
      r.slowestDuration.toFixed(1) +
      " min)<br>" +
      "Variants: " +
      r.variantsCount;

    const tags = document.createElement("div");
    tags.className = "region-tag-row";
    const speedTag = document.createElement("span");
    speedTag.className = "region-tag";
    speedTag.textContent =
      index === 0 ? "Longest cycle" : "Faster region";
    const variantTag = document.createElement("span");
    variantTag.className = "region-tag";
    variantTag.textContent =
      r.variantsCount > 1 ? "High variation" : "Stable path";

    tags.appendChild(speedTag);
    tags.appendChild(variantTag);

    item.appendChild(header);
    item.appendChild(body);
    item.appendChild(tags);

    container.appendChild(item);
  });

  regionCompareBody.innerHTML = "";
  regionCompareBody.appendChild(container);
}

function resetRegionComparison() {
  regionCompareBody.innerHTML =
    '<p class="placeholder">Enable comparison to see per-region performance and path differences.</p>';
}

// ---------------------
// LLM NARRATIVE STUB
// ---------------------

function buildLlmStubNarrative(analysis, regionSummary) {
  var mainKpi =
    analysis.kpis &&
    analysis.kpis[0] &&
    analysis.kpis[0].value
      ? analysis.kpis[0].value
      : "-";
  var slowestKpi =
    analysis.kpis &&
    analysis.kpis[1] &&
    analysis.kpis[1].value
      ? analysis.kpis[1].value
      : "-";
  var variantCount = analysis.variants ? analysis.variants.length : 0;
  var totalCases = analysis.totalCases || 0;

  var regionLine;
  if (!regionSummary || !regionSummary.length) {
    regionLine =
      "This dataset does not include explicit region-level splits, so the analysis is presented at an overall level.";
  } else {
    var slowest = regionSummary[0];
    var fastest =
      regionSummary[regionSummary.length - 1] || regionSummary[0];
    regionLine =
      "At a regional level, " +
      slowest.region +
      " is currently the slowest lane with an average end-to-end time of " +
      slowest.avgCaseDuration.toFixed(1) +
      " minutes, while " +
      fastest.region +
      " is performing relatively better at " +
      fastest.avgCaseDuration.toFixed(1) +
      " minutes. This gives us a clear lens to prioritize transformation in specific markets.";
  }

  var focusSuggestion =
    analysis.suggestions && analysis.suggestions.length
      ? analysis.suggestions[0].text
      : "The flow looks relatively healthy; focus on continuous monitoring and early anomaly detection.";

  return [
    "Across the selected vertical and scenario, the engine analyzed approximately " +
      totalCases +
      " cases and discovered an average end-to-end cycle time of " +
      mainKpi +
      ". The slowest part of the journey is " +
      slowestKpi +
      ", which represents the biggest opportunity for targeted intervention.",
    "The AI process mapper identified " +
      variantCount +
      " distinct path variant" +
      (variantCount === 1 ? "" : "s") +
      ". This highlights how different regions, teams, or products are actually working today compared to the standard SOP, and helps define a realistic \"golden path\" versus controlled local exceptions.",
    regionLine,
    "From an execution standpoint, the top recommendation from the AI layer is: " +
      focusSuggestion +
      " This can be converted directly into an execution backlog for automation, re-design, or re-skilling initiatives.",
    "In a full implementation at EXL, this narrative would be generated by an LLM orchestrated with our process mining outputs, overlaying client-specific KPIs such as cost-to-serve, SLA adherence, and customer experience, and refreshed continuously as new data flows in."
  ].join("\n\n");
}

function resetLlmNarrative() {
  llmNarrativeDiv.innerHTML =
    '<p class="placeholder">Click "Generate Narrative" to see how an LLM could summarize this process for a client.</p>';
}

// Initial state
renderEmptyOutputs();
resetRegionComparison();
resetLlmNarrative();

/*
In production, instead of buildLlmStubNarrative you could call
a serverless API route on Vercel, for example:

fetch("/api/llm-narrative", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ analysis: lastAnalysis, regionSummary: lastRegionSummary })
})
  .then(res => res.json())
  .then(data => {
    llmNarrativeDiv.innerHTML = `<p>${data.text.replace(/\n/g, "<br>")}</p>`;
  });

The backend route would call an LLM with your EXL-specific prompt.
*/
