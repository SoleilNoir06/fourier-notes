🌐 [[Dessin|Français]]

---
# The final Discrete Fourier Series formula

The analysis is done; now we draw. We reuse all our coefficients $c_{n}$ (computed by the DFT) and let time $t$ run again:
$$f(t) = \sum_{n=0}^{N-1}c_{n}\mathrm{e}^{2i\pi nt}$$
where:
- $f(t)$: the final end point (the exact coordinate of the drawing at time $t$).
- $c_{n}$: the complex coefficient (the radius and starting angle of gear $n$).
- $\mathrm{e}^{2i\pi nt}$: the engine that turns gear $n$.
- $\sum$: the complex addition of all the gears.
- $t$: the passing time.

---
# How it works visually, the chaining algorithm

To draw each frame of the animation, the algorithm stacks the vectors one by one:
1. The origin: the computation starts at the center of the screen, at $(0, 0)$.
2. Stacking: for each frequency $n$, the program computes the instantaneous vector $c_{n}\mathrm{e}^{2i\pi nt}$. Thanks to complex addition, the base of this new circle is attached to the tip of the previous one.
3. The trace: the tip of the very last gear in the chain gives the position of our pixel $f(t)$.
4. The animation: we increase time by a tiny amount (for example t += 0.005) and compute the whole chain again. Connecting the points over time, the perfect geometric shape appears on screen.

![[Cœur - chaîne en cours.png|500]]
*The heart being drawn: 8 epicycles chained end to end, from largest to smallest.*
