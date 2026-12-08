// Builds the streak card shown in README.md.
//
// The card comes from streak-stats.demolab.com, which can only count total
// contributions from a past year onwards. This script downloads that card and
// replaces the total with the contributions made in the current calendar year,
// leaving the current and longest streak untouched.

import { mkdir, writeFile } from "node:fs/promises";

const USER = process.env.GH_USER || "yarie4481";
const TOKEN = process.env.GITHUB_TOKEN;
const OUT_DIR = "assets";
const CARDS = [
  { file: "streak-light.svg", theme: "default" },
  { file: "streak-dark.svg", theme: "dark" },
];

if (!TOKEN) {
  throw new Error("GITHUB_TOKEN is required to read the contribution count");
}

const year = new Date().getUTCFullYear();

async function contributionsThisYear() {
  const query = `
    query ($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar { totalContributions }
        }
      }
    }`;
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "profile-streak-card",
    },
    body: JSON.stringify({
      query,
      variables: {
        login: USER,
        from: `${year}-01-01T00:00:00Z`,
        to: new Date().toISOString(),
      },
    }),
  });
  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }
  const body = await response.json();
  const total =
    body?.data?.user?.contributionsCollection?.contributionCalendar
      ?.totalContributions;
  if (!Number.isInteger(total)) {
    throw new Error(`Unexpected GitHub API response: ${JSON.stringify(body)}`);
  }
  return total;
}

async function fetchCard(theme) {
  const url = `https://streak-stats.demolab.com?user=${USER}&theme=${theme}&hide_border=true`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Streak card request failed with ${response.status}`);
  }
  const svg = await response.text();
  if (!svg.includes("Current Streak")) {
    throw new Error("Streak card response does not look like a streak card");
  }
  return svg;
}

// Replaces the text inside the <text> element that follows the given comment.
function replaceTextAfter(svg, comment, value) {
  const pattern = new RegExp(
    `(<!-- ${comment} -->[\\s\\S]*?<text[^>]*>)[\\s\\S]*?(</text>)`,
  );
  if (!pattern.test(svg)) {
    throw new Error(`Could not find "${comment}" in the streak card`);
  }
  return svg.replace(pattern, `$1${value}$2`);
}

const total = await contributionsThisYear();
const formattedTotal = total.toLocaleString("en-US");

const outputs = [];
for (const card of CARDS) {
  let svg = await fetchCard(card.theme);
  svg = replaceTextAfter(svg, "Total Contributions big number", formattedTotal);
  svg = replaceTextAfter(
    svg,
    "Total Contributions range",
    `Jan 1, ${year} - Present`,
  );
  outputs.push({ file: card.file, svg });
}

// Write only after every card was built, so a failed run leaves the old files.
await mkdir(OUT_DIR, { recursive: true });
for (const { file, svg } of outputs) {
  await writeFile(`${OUT_DIR}/${file}`, svg);
}

console.log(`Streak cards updated: ${formattedTotal} contributions in ${year}`);
