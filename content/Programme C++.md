
🌐 [[C++ Program|English]]

> [!abstract] En bref
> Un programme interactif qui dessine en temps réel une courbe paramétrée ou un dessin SVG à l'aide d'épicycles, en suivant pas à pas les notes de ce coffre.
> Code source : [Fourier-series sur GitHub](https://github.com/soleilnoir06/Fourier-series)

![[Interface du programme.png]]

## Ce que fait le programme

- **Formules** : on tape $x(t)$ et $y(t)$ dans l'interface, puis « Generate epicycles » ou Entrée.
- **Préréglages** : cercle, cœur, étoile et courbe de Lissajous.
- **Fichiers SVG** : un dessin vectoriel peut être ouvert avec « Browse SVG… » ou glissé dans la fenêtre.
- **Affichage** : mode sombre ou clair, cercles visibles ou masqués, nombre d'épicycles actifs.

## Technologies

- **C++** et **CMake** : langage et compilation
- **Raylib** : rendu 2D des cercles et du tracé
- **Dear ImGui** et **rlImGui** : interface graphique
- **ExprTk** : lecture et calcul des formules tapées
- **NanoSVG** et **tinyfiledialogs** : lecture des fichiers SVG et fenêtre de choix de fichier

## Du calcul au dessin

### 1. Échantillonnage

La fonction `GeneratePathFromFormulas` évalue les formules aux instants $t_{n} = \frac{2\pi n}{N}$, pour $n = 0, \dots, N-1$. Elle prend $N = 250$ points pour les préréglages et $N = 1000$ pour « Generate epicycles ». Le dessin est ensuite mis à l'échelle pour que sa plus grande dimension mesure 800 pixels.

Pour un fichier SVG, chaque courbe de Bézier est découpée en 20 points, le total est limité à 600 points, et le dessin est recentré sur la moyenne de ses points.

### 2. Analyse

La fonction `ComputeDFT` calcule, pour chaque fréquence $k$ :

$$c_{k} = \frac{1}{N} \sum_{n=0}^{N-1} z_{n}\,\mathrm{e}^{-2i\pi \frac{kn}{N}} \qquad \text{avec } z_{n} = x_{n} + i\,y_{n}$$

> [!warning] Attention aux lettres
> Dans le code, $k$ désigne la fréquence et $n$ le point : c'est l'inverse de la note [[L'analyse (la DFT)]].

Ensuite :
- le rayon vaut $\lvert c_{k} \rvert$ et l'angle de départ $\arg(c_{k})$, calculé avec `atan2` ;
- la fréquence $k$ est remplacée par $k - N$ quand $k > \frac{N}{2}$ : ce sont les fréquences centrées de [[Explicatif]] ;
- les cercles de rayon inférieur ou égal à 0,1 pixel sont ignorés, et les autres sont triés par rayon décroissant.

### 3. Synthèse et animation

À chaque image, la classe `Epicycle` augmente l'angle de chaque cercle de $\text{vitesse} \times \Delta t$, où $\Delta t$ est la durée de l'image. Chaque cercle est centré sur la pointe du précédent, et la pointe du dernier ajoute un point au tracé (voir [[Dessin]]).

## Deux différences avec les notes

**L'échelle de temps.** Le programme fait tourner le cercle $n$ à $n$ radians par seconde. Il calcule donc $\mathrm{e}^{int}$, avec $t$ en secondes, et un dessin complet prend $2\pi \approx 6{,}3$ s. Les notes utilisent $\mathrm{e}^{2i\pi nt}$, soit un tour par unité de temps. C'est la même courbe parcourue à une autre vitesse, puisque $\mathrm{e}^{int} = \mathrm{e}^{2i\pi n \frac{t}{2\pi}}$.

**L'axe vertical.** À l'écran, l'axe $y$ pointe vers le bas : l'image est le reflet du plan complexe, et un cercle de fréquence $n > 0$ tourne dans le sens horaire. C'est pour cela que la formule $y(t)$ du cœur commence par un signe moins.

## Galerie

![[Lissajous - quatre épicycles.png|500]]
*Courbe de Lissajous $x = \sin 3t$, $y = \sin 2t$ : quatre épicycles, de fréquences $\pm 2$ et $\pm 3$.*

![[Cœur - mode clair.png|500]]
*Le cœur en mode clair.*

## Pistes d'amélioration

- **Le tracé grandit sans fin** : un point est ajouté à chaque image et la liste n'est jamais vidée. On pourrait la vider après un tour complet, quand le temps écoulé dépasse $2\pi$.
- **Suppression du plus grand cercle** : pour les préréglages, la ligne `if (epicycles.size() > 250) epicycles.erase(epicycles.begin());` retirerait le plus grand cercle, puisque la liste est triée par rayon décroissant. Elle ne se déclenche pas avec 250 points, mais elle le ferait avec plus.
- **Portabilité** : `strncpy_s` et l'option `/bigobj` n'existent qu'avec le compilateur de Visual Studio.
- **Police** : le chemin `../../assets/fonts/...` est relatif, donc la police n'est trouvée que si le programme est lancé depuis le bon dossier.
