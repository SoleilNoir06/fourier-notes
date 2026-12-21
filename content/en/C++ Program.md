
🌐 [[Programme C++|Français]]

> [!abstract] In short
> An interactive program that draws a parametric curve or an SVG drawing with epicycles in real time, following the notes in this vault step by step.
> Source code: [Fourier-series on GitHub](https://github.com/soleilnoir06/Fourier-series)

![[Interface du programme.png]]

## What the program does

- **Formulas**: type $x(t)$ and $y(t)$ in the interface, then click "Generate epicycles" or press Enter.
- **Presets**: circle, heart, star, and Lissajous curve.
- **SVG files**: a vector drawing can be opened with "Browse SVG…" or dropped onto the window.
- **Display**: dark or light mode, circles shown or hidden, number of active epicycles.

## Technologies

- **C++** and **CMake**: language and build
- **Raylib**: 2D rendering of the circles and the trace
- **Dear ImGui** and **rlImGui**: graphical interface
- **ExprTk**: parsing and evaluating the typed formulas
- **NanoSVG** and **tinyfiledialogs**: reading SVG files and the file picker

## From computation to drawing

### 1. Sampling

The `GeneratePathFromFormulas` function evaluates the formulas at times $t_{n} = \frac{2\pi n}{N}$, for $n = 0, \dots, N-1$. It uses $N = 250$ points for the presets and $N = 1000$ for "Generate epicycles". The drawing is then scaled so that its largest dimension is 800 pixels.

For an SVG file, each Bézier curve is cut into 20 points, the total is capped at 600 points, and the drawing is recentered on the average of its points.

### 2. Analysis

The `ComputeDFT` function computes, for each frequency $k$:

$$c_{k} = \frac{1}{N} \sum_{n=0}^{N-1} z_{n}\,\mathrm{e}^{-2i\pi \frac{kn}{N}} \qquad \text{with } z_{n} = x_{n} + i\,y_{n}$$

> [!warning] Watch the letters
> In the code, $k$ is the frequency and $n$ is the point: the opposite of the [[Analysis (the DFT)]] note.

Then:
- the radius is $\lvert c_{k} \rvert$ and the starting angle is $\arg(c_{k})$, computed with `atan2`;
- frequency $k$ is replaced by $k - N$ when $k > \frac{N}{2}$: these are the centered frequencies from [[Explanation]];
- circles with a radius less than or equal to 0.1 pixel are ignored, and the others are sorted by decreasing radius.

### 3. Synthesis and animation

On each frame, the `Epicycle` class increases each circle's angle by $\text{speed} \times \Delta t$, where $\Delta t$ is the frame duration. Each circle is centered on the tip of the previous one, and the tip of the last one adds a point to the trace (see [[Drawing]]).

## Two differences from the notes

**The time scale.** The program rotates circle $n$ at $n$ radians per second. So it computes $\mathrm{e}^{int}$, with $t$ in seconds, and a full drawing takes $2\pi \approx 6.3$ s. The notes use $\mathrm{e}^{2i\pi nt}$, one turn per unit of time. It is the same curve traced at a different speed, since $\mathrm{e}^{int} = \mathrm{e}^{2i\pi n \frac{t}{2\pi}}$.

**The vertical axis.** On screen, the $y$ axis points down: the image is the mirror image of the complex plane, and a circle with frequency $n > 0$ rotates clockwise. That is why the heart's $y(t)$ formula starts with a minus sign.

## Gallery

![[Lissajous - quatre épicycles.png|500]]
*Lissajous curve $x = \sin 3t$, $y = \sin 2t$: four epicycles, with frequencies $\pm 2$ and $\pm 3$.*

![[Cœur - mode clair.png|500]]
*The heart in light mode.*

## Ideas for improvement

- **The trace grows forever**: a point is added on every frame and the list is never cleared. It could be cleared after one full turn, when the elapsed time exceeds $2\pi$.
- **Removing the largest circle**: for the presets, the line `if (epicycles.size() > 250) epicycles.erase(epicycles.begin());` would remove the largest circle, since the list is sorted by decreasing radius. It does not trigger with 250 points, but it would with more.
- **Portability**: `strncpy_s` and the `/bigobj` option only exist with the Visual Studio compiler.
- **Font**: the path `../../assets/fonts/...` is relative, so the font is only found if the program is launched from the right folder.
