// Products and tools shown on the home page and /products. Order is focus
// order: when focus shifts, reorder these lists rather than rewriting pages.
// See docs/decisions.md (2026-12-18).

export const GITHUB_URL = "https://github.com/nosaka4i";
export const ACCESS_URL = "mailto:hello@nosaka.ai?subject=Early%20access";

export const sentient = {
  name: "Sentient",
  version: "v0.1.0",
  tagline: "Your AI agents shouldn't be black boxes.",
  site: "/sentient/",
  docs: "/sentient/docs/",
  download: "https://github.com/nosaka4i/sentient/releases",
  shot: "/products/sentient-dashboard.png",
  points: [
    "Files, commands, processes and network connections",
    "Risky operations flagged by plain rules, not another model",
    "Open source, runs entirely on your machine",
  ],
};

export const nosaka = {
  name: "Nosaka",
  status: "Private testing",
  tagline: "An executive assistant, purpose-built.",
  about: "/about",
  points: ["Voice first, not voice added", "Memory that actually reduces effort"],
};

export const tools = [
  {
    name: "git-backlog",
    kind: "Open source · CLI",
    desc: "A lightweight backlog that lives in your git repository, built for small teams and coding agents.",
    repo: "https://github.com/nosaka4i/git-backlog",
    post: "/blog/git-backlog/",
  },
  {
    name: "rly",
    kind: "Open source · CLI",
    desc: "Bundles log files from one machine and relays them over ssh to the box where your coding agent works.",
    repo: "https://github.com/nosaka4i/rly",
  },
];
