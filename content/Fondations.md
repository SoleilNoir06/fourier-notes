🌐 [[Foundations|English]]

---
# La définition stricte de $i$

Nous savons que le carré d'un réel quelconque donnera toujours un résultat positif ou nul. Par exemple :

$$ 3 \cdot 3 = 9 \qquad \text{ou} \qquad (-2) \cdot (-2) = 4$$
Dans $\mathbb{R}$, l'équation $x^2 = -1$ est donc impossible à résoudre car par définition : $x^2 \geq 0$
Les mathématiciens ont donc "imaginé" un nouveau nombre dont le carré donne $-1$ : $i$.
Ainsi, $i^2 = -1$. De même que $8i^2 = -8$.


---
# La représentation spatiale

On peut associer l'unité imaginaire $i$ à des nombres réels pour former un nouvel ensemble : les nombres complexes (noté ${} \mathbb{C}$).
Un nombre complexe est classiquement noté $z$. Il se compose toujours de deux parties : une partie réelle (généralement notée $a$) et une partie dite "imaginaire" (un réel $b$ qui multiplie $i$).
On obtient donc l'expression :

$$z = a + ib$$
Exemples : 

$$z = 3 + 4i \qquad \text{ou} \qquad z = \sin{\frac{\pi}{3}} + \sqrt{2}i \qquad \text{ou} \qquad z = 1 -\pi i$$
On utilise un graphique 2D (le plan complexe) avec :
- L'axe horizontal (X) dictant la partie réelle
- L'axe vertical (Y) dictant la partie imaginaire

Puisque le nombre complexe $z$ est composé de deux valeurs, on peut le placer dans le plan complexe.
Le complexe $z = a + ib$ devient alors simplement un point de coordonnées $(a, b)$.


![[Plan complexe.png|500]]

---
# L'addition complexe

Pour additionner des nombres complexes, on regroupe simplement les termes de même nature. les parties réelles ensembles, et les parties imaginaires ensemble. On a par exemple :
$$z_{1} = a + ib \quad \text{et} \quad z_{2} = c + id \implies z_{1} + z_{2} = (a + c) + i(b + d)$$
Géométriquement dans le plan complexe, chaque nombre peut être vu comme un vecteur qui part de l'origine $(0, 0)$. L'addition complexe correspond donc exactement à l'addition de vecteurs 2D en géométrie analytique.

---
# La multiplication par $i$

Si on prend un nombre complexe, qu'on le place dans le plan complexe et qu'on le multiplie par $i$, son vecteur fait une rotation de $\frac{\pi}{2} \ (90°)$ dans le sens trigonométrique (sens anti-horaire).
Algébriquement : Si $z = a + ib$, alors le multiplier par $i$ donne :
$$i(a + ib) = ai + i^2b$$

Comme $i^2 = -1$, on obtient : $-b + ia$

![[Multiplication complexe.webp|500]]