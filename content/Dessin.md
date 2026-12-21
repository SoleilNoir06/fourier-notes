🌐 [[Drawing|English]]

---
# La formule finale de la Série de Fourier Discrète

L'analyse est terminée, on passe au dessin. On réutilise tous nos coefficients $c_{n}$ (calculés par la DFT) et on relance le temps t:
$$f(t) = \sum_{n=0}^{N-1}c_{n}\mathrm{e}^{2i\pi nt}$$
avec :
- $f(t)$ : Le point d'arrivée final (la coordonnée exacte du dessin au temps $t$).
- $c_{n}$ : Le coefficient complexe (le rayon et l'angle de départ de l'engrenage $n$).
- $\mathrm{e}^{2i\pi nt}$ : Le moteur qui fait tourner l'engrenage $n$.
- $\sum$ : L'addition complexe de tous les engrenages.
-  $t$ : Le temps qui s'écoule.

---
# Le fonctionnement visuel, l'algorithme d'accrochage

Pour dessiner chaque frame de l'animation, l'algorithme empile les vecteurs un par un :
1. L'origine : Le calcul démarre au centre de l'écran, en $(0, 0)$.
2. L'empilement : Pour chaque fréquence $n$, le programme calcule le vecteur instantané $c_{n}\mathrm{e}^{2i\pi nt}$. Grâce à l'addition complexe, on vient accrocher la base de ce nouveau cercle à la pointe du cercle précédent.
3. Le tracé : La pointe du tout denier engrenage de la chaîne dicte l'emplacement de notre pixel $f(t)$.
4. L'animation : On augmente un tout petit peu le temps (par exemple t += 0.005) et on recommence le calcul de toute la chaîne. En reliant au fil du temps, la forme géométrique parfaite apparait à l'écran.

![[Cœur - chaîne en cours.png|500]]
*Le cœur en cours de tracé : 8 épicycles accrochés bout à bout, du plus grand au plus petit.*
