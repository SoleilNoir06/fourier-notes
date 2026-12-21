
🌐 [[Explicatif|Français]]

> [!abstract] The project in one sentence
> This program redraws a closed shape with a chain of rotating circles, the **epicycles**. The size, starting angle, and speed of each circle are computed by the **discrete Fourier transform** (DFT).

![[Cœur - tracé final.png|500]]

## The idea

A closed drawing can be seen as a point that moves around the plane and comes back to where it started. By identifying the plane with $\mathbb{C}$, each position $(x, y)$ becomes a complex number $z = x + iy$ (see [[Foundations]]).

An epicycle is a vector of fixed length that rotates at a constant speed. In complex notation, it is the term:

$$c_{n}\,\mathrm{e}^{2i\pi nt}$$

where:
- $\lvert c_{n} \rvert$: the radius of the circle
- $\arg(c_{n})$: its starting angle, at $t = 0$
- $n \in \mathbb{Z}$: its speed in turns per unit of time, whose sign gives the direction of rotation (see [[Engine]])

The circles are chained end to end: the base of each vector sits on the tip of the previous one, which amounts to adding the vectors. The tip of the last circle then traces the curve:

$$f(t) = \sum_{n} c_{n}\,\mathrm{e}^{2i\pi nt}$$

The whole problem is to find the coefficients $c_{n}$ that turn this curve into the desired drawing.

## The program's steps

**1. Sampling.** We take $N$ points $x_{0}, x_{1}, \dots, x_{N-1}$ along the drawing. Each point is a complex number.

**2. Analysis.** The DFT computes one coefficient per frequency (see [[Analysis (the DFT)]]):

$$c_{n} = \frac{1}{N} \sum_{k=0}^{N-1} x_{k}\,\mathrm{e}^{-2i\pi \frac{kn}{N}}$$

**3. Synthesis.** The $N$ circles rotate and their vectors are added together (see [[Drawing]]).

**4. Animation.** $t$ moves from $0$ to $1$: the tip of the chain traces the drawing, then starts over, since $f(t + 1) = f(t)$.

## What is mathematically guaranteed

> [!important] Exact reconstruction
> With $N$ circles whose frequencies are $N$ consecutive integers, the chain passes exactly through every sampled point:
> $$f\left(\frac{k}{N}\right) = x_{k} \qquad \text{for } k = 0, \dots, N-1$$
> This is the inverse DFT formula.

**Between two points.** Only the positions at times $\frac{k}{N}$ are fixed. Since $\mathrm{e}^{2i\pi (n-N)\frac{k}{N}} = \mathrm{e}^{2i\pi n\frac{k}{N}}$, frequency $n$ can be replaced by $n - N$ without changing the points reached. So we choose centered frequencies, from $-\frac{N}{2}$ to $\frac{N}{2} - 1$: these are the slowest possible circles, which keeps very fast circles from making the curve wiggle between two points.

**With fewer circles.** If only some of the circles are kept, the error on the sampled points is, by Parseval's identity:

$$\sum_{k=0}^{N-1} \lvert x_{k} - \tilde{x}_{k} \rvert^{2} = N \sum_{n \text{ removed}} \lvert c_{n} \rvert^{2}$$

where $\tilde{x}_{k}$ is the point reached with the remaining circles. Keeping the circles with the largest radii therefore makes this error as small as possible. That is why they are sorted by decreasing radius.

![[Carré - 28 épicycles.png|500]]
*A square with rounded corners drawn with 28 epicycles: the program only keeps circles with a radius greater than 0.1 pixel. The rounded corners and the small ripples along the sides come from the removed circles.*

**The first link.** The coefficient $c_{0} = \frac{1}{N} \sum_{k=0}^{N-1} x_{k}$ is the average of the sampled points. This zero-frequency "circle" does not rotate: it places the start of the chain at the center of the drawing's points.

## The program

The program is written in C++. Screenshots are in [[C++ Program]].
