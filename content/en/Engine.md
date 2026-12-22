🌐 [[Moteur|Français]]

---
# The fundamental equation

It is one of the most powerful and famous equations in mathematics. It builds a direct bridge between algebra and pure geometry.
In our drawing context, it is simply the basic mechanism that will generate our perfect circles:
$$\mathrm{e}^{i\theta} = \cos\theta + i\sin \theta$$
where:
- $\theta$: the rotation angle (in radians)
- $\cos \theta$: the real part in the complex plane
- $i\sin \theta$: the imaginary part in the complex plane

We know that for any angle $\theta$, the coordinates $(\cos \theta, \sin \theta)$ land exactly on the unit circle, of radius $1$.
So $\mathrm{e}^{i\theta}$ is nothing other than a point on the unit circle.

---
# Adding time

Now imagine that the angle $\theta$ is not fixed, but is instead the passing time. The formula becomes:
$$\mathrm{e}^{it} = \cos t + i\sin t$$

where:
- $t$: time, $[t] = \mathrm{s}$

This way, as time passes, the angle keeps growing. The point goes around the circle continuously. We have our first rotating epicycle.

![[Cercle - un épicycle.png|500]]
*A single epicycle: the tip of the vector travels around the circle.*

---
# Controlling speed and direction

To have full control over the animation, we add two key elements to our time engine: the constant $2\pi$ and the variable $n$. This finally gives:
$$\mathrm{e}^{2i\pi nt}$$
### Role of $2\pi$
- 1 full turn around the unit circle $\implies$ an angle of $2\pi\ \mathrm{rad}$.
This makes one unit of time (1 s, for example) correspond exactly to 1 turn.

### Role of $n$
- It is an integer that sets the frequency and the direction of rotation.

For example:
$n = 3 \implies$ 3 turns/s counterclockwise
$n = -2 \implies$ 2 turns/s clockwise
$n = 0 \implies$ the circle stays still

![[Étoile - deux épicycles.png|500]]
*The program's star: two epicycles, $n = 1$ (large circle) and $n = -4$ (small circle), rotating in opposite directions. The screen's vertical axis points down, so the directions of rotation appear reversed on screen.*
