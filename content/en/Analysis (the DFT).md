🌐 [[L'analyse (la DFT)|Français]]

---
# The basic principle

The goal of the DFT is to start from a static drawing and compute the complex coefficient of each gear.
The complex coefficient $c_{n}$ is a complex number that gives the radius and the starting angle of the circle.

---
# Sampling, the input data

Computers can't handle infinity. Instead of a continuous curve, the shape is cut into $N$ evenly spaced points. 1 point = 1 2D coordinate = 1 complex number.

---
# The Discrete Fourier Transform (DFT) formula

To compute the complex coefficient, we use this formula:

$$c_{n} = \frac{1}{N} \sum_{k=0}^{N-1}x_{k}\mathrm{e}^{-i\frac{2\pi }{N}kn} $$
where:
- $N$: total number of points in the shape
- $n$: speed of the circle being computed
- $k$: loop counter (from $0$ to $N-1$)
- $x_{k}$: spatial coordinates of point $k$

---
# The analysis engine and Euler

## Switching to trigonometry (Euler)
A computer can't compute a power with an $i$ in it. We use Euler's formula to turn this block into simple, separate $X$ and $Y$ coordinates.
- Our angle is $\theta = \frac{2\pi}{N}kn$, so the engine becomes $\cos \theta + i\sin \theta$.

## Anatomy of the angle
- $\frac{2\pi}{N}$: one sector of the circle (the base angle between two points).
- $k$: we move forward one sector at a time (for each point in the loop).
- $n$: we multiply by the speed of the gear being tested.

## The role of the minus sign ($-$)
It is crucial. It makes the analysis engine rotate clockwise.

## The physical intuition (resonance)
It is a resonance test. If we rotate all the points of our drawing backward at speed $n$, we brake and isolate gear $n$.
- If we average all of this and land on a point far from the center, that gives our coefficient $c_{n}$ (circle $n$ is large).
- If the average falls exactly on $(0,0)$, circle $n$ does not exist in this drawing.
