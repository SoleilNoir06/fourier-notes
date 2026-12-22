---
title: Analyse de Fourier par épicycles
---

🌐 [[en/index|English]]

Comment dessiner n'importe quelle forme avec des cercles qui tournent ? Ces notes partent des nombres complexes pour arriver à la transformée de Fourier discrète, et expliquent pas à pas les mathématiques de mon programme C++ qui dessine à l'aide d'épicycles.

![[Animation du dessin.gif|480]]
*Le programme dessine un cœur avec 8 épicycles.*

**[Code source sur GitHub](https://github.com/SoleilNoir06/Fourier-series)** · **[Télécharger pour Windows](https://github.com/SoleilNoir06/Fourier-series/releases/latest)**

---
## Sommaire

### 1. [[Explicatif|Le projet en bref]]

### 2. [[Fondations|Les fondations : les nombres complexes en 2D]]
- [[Fondations#La définition stricte de $i$|La définition stricte de i]]
- [[Fondations#La représentation spatiale|La représentation spatiale : z = a + ib vu comme coordonnées (a, b)]]
- [[Fondations#L'addition complexe|L'addition complexe]]
- [[Fondations#La multiplication par $i$|La multiplication par i]]

### 3. [[Moteur|Le moteur de l'animation : la formule d'Euler]]
- [[Moteur#L'équation fondamentale|L'équation fondamentale]]
- [[Moteur#L'ajout du temps|L'ajout du temps]]
- [[Moteur#Gestion de la vitesse et du sens|La gestion de la vitesse et du sens]]

### 4. [[L'analyse (la DFT)|L'analyse (la DFT) : trouver l'ADN de la forme]]
- [[L'analyse (la DFT)#Le principe de base|Le principe de base]]
- [[L'analyse (la DFT)#L'échantillonnage, les données d'entrée|L'échantillonnage : les données d'entrée]]
- [[L'analyse (la DFT)#La formule de la Transformée de Fourier Discrète (DFT)|La formule de la DFT]]
- [[L'analyse (la DFT)#Le moteur d'analyse et Euler|Le moteur d'analyse et Euler]]

### 5. [[Dessin|La synthèse (le dessin) : empiler les épicycles]]
- [[Dessin#La formule finale de la Série de Fourier Discrète|La formule finale de la série de Fourier discrète]]
- [[Dessin#Le fonctionnement visuel, l'algorithme d'accrochage|Le fonctionnement visuel : l'algorithme d'accrochage]]

### 6. [[Programme C++|Le programme C++]]
