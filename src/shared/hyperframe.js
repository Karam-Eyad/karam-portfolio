const esc = (value) => String(value).replace(/[&<>'"]/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "'": "&#39;",
  '"': "&quot;"
})[character]);

const templates = {
  "agent": { variant: "flow", nodes: ["INPUT", "AGENT", "ACTION", "OUTPUT"] },
  "automation": { variant: "flow", nodes: ["INPUT", "SYSTEM", "PLAN", "PUBLISH"] },
  "content": { variant: "editor", nodes: ["CONTENT", "BUILD", "ACTION", "PUBLISH"] },
  "portfolio": { variant: "editor", nodes: ["INPUT", "SYSTEM", "BUILD", "ARCHIVE"] },
  "commerce": { variant: "commerce", nodes: ["INPUT", "SYSTEM", "ACTION", "DELIVERY"] },
  "website": { variant: "browser", nodes: ["INPUT", "BUILD", "SYSTEM", "PUBLISH"] },
  "backend": { variant: "flow", nodes: ["INPUT", "SYSTEM", "SECURE", "OUTPUT"] },
  "security": { variant: "security", nodes: ["INPUT", "SECURE", "SYSTEM", "OUTPUT"] },
  "productivity": { variant: "editor", nodes: ["INPUT", "PLAN", "ACTION", "ARCHIVE"] },
  "company-site": { variant: "browser", nodes: ["INPUT", "BUILD", "SYSTEM", "PUBLISH"] },
  "price-watch": { variant: "editor", nodes: ["INPUT", "CONTENT", "SYSTEM", "PUBLISH"] },
  "creative-workflow": { variant: "flow", nodes: ["INPUT", "PLAN", "BUILD", "PUBLISH"] },
  "shared-clinic": { variant: "clinic", nodes: ["MESSAGE", "AI ASSISTANT", "SCHEDULE", "BOOKING"] }
};

const pathLayer = (variant) => `
  <svg class="hf-paths" viewBox="0 0 720 320" preserveAspectRatio="none" aria-hidden="true">
    <path class="hf-path hf-path--main" pathLength="1" d="${variant === "security" ? "M80 160 C180 35 285 35 360 160 S540 285 640 160" : "M72 160 C180 160 190 80 300 80 S420 240 530 240 S602 160 648 160"}" />
    <path class="hf-path hf-path--branch" pathLength="1" d="M300 80 C390 80 410 160 500 160" />
    <circle class="hf-signal" r="5"><animateMotion dur="3.6s" repeatCount="indefinite" path="M72 160 C180 160 190 80 300 80 S420 240 530 240 S602 160 648 160" /></circle>
  </svg>`;

const node = (label, index, modifier = "") => `
  <div class="hf-node hf-node--${index + 1} ${modifier}" data-hf-step>
    <span class="hf-status" aria-hidden="true"></span>
    <span>${esc(label)}</span>
  </div>`;

const flowScene = (template) => `
  ${pathLayer(template.variant)}
  <div class="hf-flow" aria-hidden="true">
    ${template.nodes.map((label, index) => node(label, index, index === 1 ? "hf-node--core" : "")).join("")}
  </div>`;

const editorScene = (template) => `
  ${pathLayer(template.variant)}
  <div class="hf-editor" aria-hidden="true">
    <div class="hf-editor-rail" data-hf-step>${template.nodes.map((label, index) => `<span class="${index === 1 ? "is-active" : ""}">${esc(label)}</span>`).join("")}</div>
    <div class="hf-editor-canvas" data-hf-step><i></i><i></i><i></i><strong>${esc(template.nodes[2])}</strong></div>
    <div class="hf-editor-output" data-hf-step><span></span><span></span><span></span><b>${esc(template.nodes[3])}</b></div>
  </div>`;

const browserScene = (template) => `
  <div class="hf-browser" aria-hidden="true" data-hf-step>
    <div class="hf-browser-bar"><i></i><i></i><i></i><span>${esc(template.nodes[1])}</span></div>
    <div class="hf-browser-body">
      <div class="hf-browser-nav"></div>
      <div class="hf-browser-hero"><span>${esc(template.nodes[2])}</span><i></i></div>
      <div class="hf-browser-cards"><i></i><i></i><i></i></div>
    </div>
    <span class="hf-browser-output">${esc(template.nodes[3])}</span>
  </div>`;

const commerceScene = (template) => `
  ${pathLayer(template.variant)}
  <div class="hf-commerce" aria-hidden="true">
    <div class="hf-products" data-hf-step><i></i><i></i><i></i><i></i></div>
    ${node(template.nodes[1], 1, "hf-node--core")}
    <div class="hf-order" data-hf-step><span>${esc(template.nodes[2])}</span><i></i><i></i><strong>${esc(template.nodes[3])}</strong></div>
  </div>`;

const securityScene = (template) => `
  ${pathLayer(template.variant)}
  <div class="hf-security" aria-hidden="true">
    <div class="hf-orbit hf-orbit--outer" data-hf-step></div>
    <div class="hf-orbit hf-orbit--inner" data-hf-step></div>
    ${node(template.nodes[1], 1, "hf-node--core")}
    <span class="hf-security-node hf-security-node--one" data-hf-step>${esc(template.nodes[0])}</span>
    <span class="hf-security-node hf-security-node--two" data-hf-step>${esc(template.nodes[2])}</span>
    <span class="hf-security-node hf-security-node--three" data-hf-step>${esc(template.nodes[3])}</span>
  </div>`;

const clinicScene = () => `
  <svg class="hf-paths hf-paths--clinic" viewBox="0 0 720 360" preserveAspectRatio="none" aria-hidden="true">
    <path class="hf-path hf-path--main" pathLength="1" d="M120 88 C220 88 228 180 330 180 S450 88 560 88" />
    <path class="hf-path hf-path--branch" pathLength="1" d="M330 180 C430 180 445 278 560 278" />
    <circle class="hf-signal" r="5"><animateMotion dur="3.8s" repeatCount="indefinite" path="M120 88 C220 88 228 180 330 180 S450 88 560 88" /></circle>
  </svg>
  <div class="hf-clinic" aria-hidden="true">
    <div class="hf-messages" data-hf-step><span>MESSAGE</span><i></i><i></i><i></i></div>
    <div class="hf-assistant" data-hf-step><span class="hf-status"></span><strong>AI ASSISTANT</strong><i></i></div>
    <div class="hf-calendar" data-hf-step><span>SCHEDULE</span><b>12</b><b class="is-selected">13</b><b>14</b><b>15</b></div>
    <div class="hf-booking" data-hf-step><span class="hf-status"></span><strong>BOOKING</strong><i>CONFIRMED</i></div>
  </div>`;

const renderers = {
  flow: flowScene,
  editor: editorScene,
  browser: browserScene,
  commerce: commerceScene,
  security: securityScene,
  clinic: clinicScene
};

export function createHyperframe(type, project) {
  const template = templates[type] || templates.website;
  const renderScene = renderers[template.variant] || renderers.flow;
  const label = `${project.title} system diagram: ${template.nodes.join(" to ")}`;

  return `
    <figure class="hyperframe hyperframe--${esc(template.variant)}" data-hyperframe="${esc(type)}" aria-label="${esc(label)}">
      <div class="hyperframe-grid" aria-hidden="true"></div>
      <div class="hyperframe-corners" aria-hidden="true"></div>
      <div class="hyperframe-scene">${renderScene(template)}</div>
      <figcaption><span>LIVE SYSTEM / ${esc(type)}</span><span>FIG. ${esc(project.figure || "01")}</span></figcaption>
    </figure>`;
}
