// Проверяет, что внутренние ссылки в папке public ведут на существующие файлы.
import { existsSync, readFileSync, readdirSync } from "node:fs";

let broken = 0;
for (const file of readdirSync("public").filter((name) => name.endsWith(".html"))) {
  const html = readFileSync(`public/${file}`, "utf8");
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#)/.test(link)) continue;
    if (!existsSync(`public/${link.split("#")[0]}`)) {
      console.error(`${file}: битая ссылка ${link}`);
      broken++;
    }
  }
}
if (broken) process.exit(1);
console.log("Внутренние ссылки в порядке");
