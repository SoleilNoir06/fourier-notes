🌐 [[Analysis (the DFT)|English]]

---
# Le principe de base

Le but de la DFT est de partir d'un dessin statique et de calculer le coefficient complexe pour chaque engrenage. 
Le coefficient complexe $c_{n}$ est un nombre complexe donnant le rayon et l'angle de départ du cercle.

---
# L'échantillonnage, les données d'entrée

L'informatique ne gère pas l'infini. Au lieu d'avoir une courbe continue, on découpe la forme en $N$ points à intervalles réguliers. 1 point = 1 coordonnée 2D = 1 nombre complexe.

---
# La formule de la Transformée de Fourier Discrète (DFT)

Pour calculer le coefficient complexe, on utilise cette formule :

$$c_{n} = \frac{1}{N} \sum_{k=0}^{N-1}x_{k}\mathrm{e}^{-i\frac{2\pi }{N}kn} $$
avec :
- $N$ : nombre total de points de la forme
- $n$ : vitesse du cercle calculé 
- $k$ : compteur de la boucle (de $0$ à $N-1$)
- $x_{k}$ : coordonnées spatiales du point $k$

---
# Le moteur d'analyse et Euler

## Le passage à la trigo (Euler) 
Un ordinateur ne sait pas calculer une puissance avec un $i$. On utilise Euler pour transformer ce bloc en de simples coordonnées $X$ et $Y$ séparées.
- Notre angle est : $\theta = \frac{2\pi}{N}kn$, le moteur devient donc $\cos \theta + i\sin \theta$.

## Anatomie de l'angle
- $\frac{2\pi}{N}$ : Un secteur du cercle (l'angle de base entre chaque point).
- $k$ : On avance secteur par secteur (pour chaque point de la boucle).
- $n$ : On multiplie par la vitesse de l'engrenage qu'on est en train de tester.

## Le rôle du signe moins ($-$)
Il est crucial. Il fait tourner le moteur d'analyse dans le sens horaire.

## L'intuition physique (la résonance)
C'est un test de résonance. Si on fait tourner tous les points de notre dessin en marche arrière à la vitesse $n$, on freine et on isole l'engrenage $n$.
- Si on calcule la moyenne de tout ça et qu'on trouve un point loin du centre, cela donne notre coefficient $c_{n}$ (le cercle $n$ est grand).
- Si la moyenne tombe exactement sur $(0,0)$, c'est que le cercle $n$ n'existe pas dans ce dessin.