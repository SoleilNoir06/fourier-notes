🌐 [[Engine|English]]

---
# L'équation fondamentale

Il s'agit de l'une des équations les plus puissantes et célèbres des mathématiques. Elle crée un pont direct entre l'algèbre et la géométrie pure.
Dans notre contexte de dessin, c'est tout simplement la mécanique de base qui va générer nos cercles parfaits :
$$\mathrm{e}^{i\theta} = \cos\theta + i\sin \theta$$
avec :
- $\theta$ : l'angle de rotation (en radians)
- $\cos \theta$ : la partie réelle du plan complexe
- $i\sin \theta$ : la partie imaginaire du plan complexe

On sait que, pour n'importe quel angle $\theta$, les coordonnées $(\cos \theta, \sin \theta)$ tombent exactement sur le bord du cercle trigonométrique de rayon $1$.
Donc, $\mathrm{e}^{i\theta}$ n'est autre qu'un point situé sur le bord du cercle trigonométrique.

---
# L'ajout du temps

Maintenant, imaginons que l'angle $\theta$ ne soit pas fixe, mais que ce soit le temps qui passe. Ainsi, la formule devient :
$$\mathrm{e}^{it} = \cos t + i\sin t$$

avec :
- $t$ : le temps, $[t] = \mathrm{s}$

De cette manière, à mesure que le temps passe, l'angle grandit continuellement. Le point fait le tour du cercle en continu. Nous avons notre premier épicycle en rotation.

![[Cercle - un épicycle.png|500]]
*Un seul épicycle : la pointe du vecteur parcourt le cercle.*

---
# Gestion de la vitesse et du sens

Afin d'avoir un contrôle total sur notre animation, on ajoute deux éléments cruciaux à notre moteur temporel : la constante $2\pi$ et la variable $n$. On obtient finalement :
$$\mathrm{e}^{2i\pi nt}$$
### Rôle de $2\pi$
- 1 tour complet du cercle trigonométrique $\implies$ angle de $2\pi\ \mathrm{rad}$.
Ainsi, une unité de temps (1 s, par exemple) correspond exactement à 1 tour.

### Rôle de $n$
- Il s'agit d'un nombre entier dictant la fréquence et le sens de rotation.

Par exemple :
$n = 3 \implies$ 3 tours/s dans le sens trigonométrique
$n = -2 \implies$ 2 tours/s dans le sens horaire
$n = 0 \implies$ cercle immobile

![[Étoile - deux épicycles.png|500]]
*L'étoile du programme : deux épicycles, $n = 1$ (grand cercle) et $n = -4$ (petit cercle), qui tournent en sens opposés. L'axe vertical de l'écran pointe vers le bas, donc les sens de rotation apparaissent inversés à l'écran.*
