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
fs.rmSync(out, { recursive: true, force: true })
fs.cpSync(vault, out, { recursive: true, filter: (src) => !path.basename(src).startsWith(".") })

for (const file of fs.readdirSync(out, { recursive: true })) {
  if (!file.endsWith(".md")) continue
  const p = path.join(out, file)
  const name = path.basename(file, ".md")
  let s = fs.readFileSync(p, "utf8")
  s = s.replace(/^\s*---\r?\n(?=#)/, "") // trait horizontal en tête : Quartz le prendrait pour des métadonnées
  s = s.replace(new RegExp(`^# ${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\r?\\n`), "") // titre déjà affiché par Quartz
  fs.writeFileSync(p, s)
}

const toc = path.join(out, "_Table des matières.md")
if (fs.existsSync(toc)) {
  const body = fs.readFileSync(toc, "utf8")
  fs.writeFileSync(path.join(out, "index.md"), `---\ntitle: Analyse de Fourier par épicycles\n---\n\n${body.trimStart()}`)
  fs.rmSync(toc)
}
console.log("Notes copiées dans content/")
