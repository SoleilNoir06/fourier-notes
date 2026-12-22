
🌐 [[Explanation|English]]

> [!abstract] Le projet en une phrase
> Ce programme redessine une forme fermée à l'aide d'une chaîne de cercles en rotation, les **épicycles**. La taille, l'angle de départ et la vitesse de chaque cercle sont calculés par la **transformée de Fourier discrète** (DFT).

![[Cœur - tracé final.png|500]]

## L'idée

Un dessin fermé peut être vu comme un point qui se déplace dans le plan et revient à son point de départ. En identifiant le plan à $\mathbb{C}$, chaque position $(x, y)$ devient un nombre complexe $z = x + iy$ (voir [[Fondations]]).

Un épicycle est un vecteur de longueur fixe qui tourne à vitesse constante. En notation complexe, c'est le terme :

$$c_{n}\,\mathrm{e}^{2i\pi nt}$$

avec :
- $\lvert c_{n} \rvert$ : le rayon du cercle
- $\arg(c_{n})$ : son angle de départ, à $t = 0$
- $n \in \mathbb{Z}$ : sa vitesse en tours par unité de temps, dont le signe donne le sens de rotation (voir [[Moteur]])

On accroche les cercles bout à bout : la base de chaque vecteur est posée sur la pointe du précédent, ce qui revient à additionner les vecteurs. La pointe du dernier cercle trace alors la courbe :

$$f(t) = \sum_{n} c_{n}\,\mathrm{e}^{2i\pi nt}$$

Tout le problème est de trouver les coefficients $c_{n}$ qui font de cette courbe le dessin voulu.

## Les étapes du programme

**1. Échantillonnage.** On relève $N$ points $x_{0}, x_{1}, \dots, x_{N-1}$ le long du dessin. Chaque point est un nombre complexe.

**2. Analyse.** La DFT calcule un coefficient par fréquence (voir [[L'analyse (la DFT)]]) :

$$c_{n} = \frac{1}{N} \sum_{k=0}^{N-1} x_{k}\,\mathrm{e}^{-2i\pi \frac{kn}{N}}$$

**3. Synthèse.** On fait tourner les $N$ cercles et on additionne leurs vecteurs (voir [[Dessin]]).

**4. Animation.** On fait avancer $t$ de $0$ à $1$ : la pointe de la chaîne trace le dessin, puis recommence, car $f(t + 1) = f(t)$.

## Ce qui est mathématiquement garanti

> [!important] Reconstruction exacte
> Avec $N$ cercles dont les fréquences sont $N$ entiers consécutifs, la chaîne passe exactement par chaque point relevé :
> $$f\left(\frac{k}{N}\right) = x_{k} \qquad \text{pour } k = 0, \dots, N-1$$
> C'est la formule de la DFT inverse.

**Entre deux points.** Seules les positions aux instants $\frac{k}{N}$ sont imposées. Comme $\mathrm{e}^{2i\pi (n-N)\frac{k}{N}} = \mathrm{e}^{2i\pi n\frac{k}{N}}$, on peut remplacer la fréquence $n$ par $n - N$ sans changer les points atteints. On choisit donc les fréquences centrées, avec $-\frac{N}{2} < n \leq \frac{N}{2}$ : ce sont les cercles les plus lents possibles, ce qui évite que des cercles très rapides fassent onduler la courbe entre deux points.

**Avec moins de cercles.** Si on ne garde que certains cercles, l'erreur commise sur les points relevés vaut, d'après l'égalité de Parseval :

$$\sum_{k=0}^{N-1} \lvert x_{k} - \tilde{x}_{k} \rvert^{2} = N \sum_{n \text{ retirés}} \lvert c_{n} \rvert^{2}$$

où $\tilde{x}_{k}$ est le point atteint avec les cercles restants. Garder les cercles de plus grand rayon rend donc cette erreur la plus petite possible. C'est pourquoi on les trie par rayon décroissant.

![[Carré - 28 épicycles.png|500]]
*Un carré aux coins arrondis tracé avec 28 épicycles : le programme ne garde que les cercles de rayon supérieur à 0,1 pixel. Les coins arrondis et les petites ondulations le long des côtés s'expliquent par les cercles retirés.*

**Le premier maillon.** Le coefficient $c_{0} = \frac{1}{N} \sum_{k=0}^{N-1} x_{k}$ est la moyenne des points relevés. Ce « cercle » de fréquence nulle ne tourne pas : il place le départ de la chaîne au centre des points du dessin.

## Le programme

Le programme est écrit en C++. Les captures d'écran sont dans [[Programme C++]].
