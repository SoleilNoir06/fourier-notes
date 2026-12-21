🌐 [[Fondations|Français]]

---
# The strict definition of $i$

We know that the square of any real number is always positive or zero. For example:

$$ 3 \cdot 3 = 9 \qquad \text{or} \qquad (-2) \cdot (-2) = 4$$
In $\mathbb{R}$, the equation $x^2 = -1$ therefore has no solution, since by definition $x^2 \geq 0$.
So mathematicians "imagined" a new number whose square is $-1$: $i$.
Thus $i^2 = -1$, and likewise $8i^2 = -8$.


---
# The spatial representation

The imaginary unit $i$ can be combined with real numbers to form a new set: the complex numbers (written $\mathbb{C}$).
A complex number is usually written $z$. It always has two parts: a real part (usually written $a$) and a so-called "imaginary" part (a real number $b$ that multiplies $i$).
This gives the expression:

$$z = a + ib$$
Examples:

$$z = 3 + 4i \qquad \text{or} \qquad z = \sin{\frac{\pi}{3}} + \sqrt{2}i \qquad \text{or} \qquad z = 1 -\pi i$$
We use a 2D graph (the complex plane) where:
- The horizontal axis (X) gives the real part
- The vertical axis (Y) gives the imaginary part

Since the complex number $z$ is made of two values, it can be placed in the complex plane.
The complex number $z = a + ib$ then simply becomes a point with coordinates $(a, b)$.


![[Plan complexe.png|500]]

---
# Complex addition

To add complex numbers, we simply group terms of the same kind: the real parts together, and the imaginary parts together. For example:
$$z_{1} = a + ib \quad \text{and} \quad z_{2} = c + id \implies z_{1} + z_{2} = (a + c) + i(b + d)$$
Geometrically, in the complex plane, each number can be seen as a vector starting at the origin $(0, 0)$. Complex addition is therefore exactly 2D vector addition from analytic geometry.

---
# Multiplication by $i$

If we take a complex number, place it in the complex plane, and multiply it by $i$, its vector rotates by $\frac{\pi}{2} \ (90°)$ counterclockwise.
Algebraically: if $z = a + ib$, multiplying it by $i$ gives:
$$i(a + ib) = ai + i^2b$$

Since $i^2 = -1$, we get: $-b + ia$

![[Multiplication complexe.webp|500]]
