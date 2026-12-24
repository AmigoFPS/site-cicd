// Собирает страницы из src/pages и общего шаблона в папку public.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const OUT = "public";
const ORDER = ["index.html", "labs.html", "pipeline.html"];

const template = readFileSync("src/template.html", "utf8");
const pages = readdirSync("src/pages")
  .filter((file) => file.endsWith(".html"))
  .sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))
  .map((file) => {
    const source = readFileSync(`src/pages/${file}`, "utf8");
    const match = source.match(/^<!-- title: (.+?) -->\n/);
    if (!match) throw new Error(`${file}: в первой строке нет <!-- title: ... -->`);
    return { file, title: match[1], content: source.slice(match[0].length).trimEnd() };
  });

const sha = process.env.GITHUB_SHA ?? process.env.VERCEL_GIT_COMMIT_SHA;
const commit = sha ? sha.slice(0, 7) : "локальная сборка";
const date = new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow", dateStyle: "short", timeStyle: "short" });

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
cpSync("src/style.css", `${OUT}/style.css`);

for (const page of pages) {
  const nav = pages
    .map(({ file, title }) => `      <a href="${file}"${file === page.file ? ' aria-current="page"' : ""}>${title}</a>`)
    .join("\n");
  const values = { title: page.title, nav, content: page.content, date: `${date} (МСК)`, commit };
  writeFileSync(`${OUT}/${page.file}`, template.replace(/{{(\w+)}}/g, (_, key) => values[key]));
}
console.log(`Собрано страниц: ${pages.length}`);
