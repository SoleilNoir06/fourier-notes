# Analyse de Fourier par épicycles

Site web de mes notes Obsidian sur l'analyse de Fourier et le dessin par épicycles, généré avec [Quartz](https://quartz.jzhao.xyz).
Le programme C++ est dans le dépôt [Fourier-series](https://github.com/soleilnoir06/Fourier-series).

## Mettre le site à jour

1. Copier les notes du coffre dans `content/` (le dossier est vidé puis rempli) :
   ```bash
   node sync-notes.mjs "G:\Mon Drive\Obsidian\Analyse de Fourier par Epicycles"
   ```
2. Prévisualiser sur http://localhost:8080 :
   ```bash
   npx quartz build --serve
   ```
3. Publier :
   ```bash
   git add -A
   git commit -m "Mise à jour des notes"
   git push
   ```
   GitHub Actions reconstruit le site, en ligne une à deux minutes plus tard.
