// Copie les notes du coffre Obsidian dans content/ pour Quartz.
// Usage : node sync-notes.mjs "G:\Mon Drive\Obsidian\Analyse de Fourier par Epicycles"
// Attention : vide content/ avant la copie (le coffre est la seule source).
import fs from "node:fs"
import path from "node:path"

const vault = process.argv[2]
if (!vault || !fs.existsSync(path.join(vault, ".obsidian"))) {
  console.error("Donne le chemin du coffre (le dossier qui contient .obsidian).")
  process.exit(1)
}
const out = "content"
// Tables des matières du coffre -> pages d'accueil du site (une par langue)
const homes = [
  { from: "_Table des matières", to: "index", title: "Analyse de Fourier par épicycles" },
  { from: "en/_Table of contents", to: "en/index", title: "Fourier Analysis with Epicycles" },
]

fs.rmSync(out, { recursive: true, force: true })
fs.cpSync(vault, out, { recursive: true, filter: (src) => !path.basename(src).startsWith(".") })

for (const file of fs.readdirSync(out, { recursive: true })) {
  if (!file.endsWith(".md")) continue
  const p = path.join(out, file)
  const name = path.basename(file, ".md")
  let s = fs.readFileSync(p, "utf8")
  s = s.replace(/^\s*---\r?\n(?=#)/, "") // trait horizontal en tête : Quartz le prendrait pour des métadonnées
  s = s.replace(new RegExp(`^# ${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\r?\\n`), "") // titre déjà affiché par Quartz
  for (const h of homes) s = s.replaceAll(`[[${path.basename(h.from)}`, `[[${h.to}`)
  fs.writeFileSync(p, s)
}

for (const h of homes) {
  const src = path.join(out, `${h.from}.md`)
  if (!fs.existsSync(src)) continue
  const body = fs.readFileSync(src, "utf8")
  fs.writeFileSync(path.join(out, `${h.to}.md`), `---\ntitle: ${h.title}\n---\n\n${body.trimStart()}`)
  fs.rmSync(src)
}
console.log("Notes copiées dans content/")
