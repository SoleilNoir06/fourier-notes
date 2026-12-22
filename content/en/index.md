---
title: Fourier Analysis with Epicycles
---

🌐 [[index|Français]]

How do you draw any shape with rotating circles? These notes start from complex numbers, build up to the discrete Fourier transform, and explain step by step the math behind my C++ program that draws with epicycles.

![[Animation du dessin.gif|480]]
*The program drawing a heart with 8 epicycles.*

**[Source code on GitHub](https://github.com/SoleilNoir06/Fourier-series)** · **[Download for Windows](https://github.com/SoleilNoir06/Fourier-series/releases/latest)**

---
## Contents

### 1. [[Explanation|The project at a glance]]

### 2. [[Foundations|Foundations: complex numbers in 2D]]
- [[Foundations#The strict definition of $i$|The strict definition of i]]
- [[Foundations#The spatial representation|The spatial representation: z = a + ib seen as coordinates (a, b)]]
- [[Foundations#Complex addition|Complex addition]]
- [[Foundations#Multiplication by $i$|Multiplication by i]]

### 3. [[Engine|The animation engine: Euler's formula]]
- [[Engine#The fundamental equation|The fundamental equation]]
- [[Engine#Adding time|Adding time]]
- [[Engine#Controlling speed and direction|Controlling speed and direction]]

### 4. [[Analysis (the DFT)|Analysis (the DFT): finding the shape's DNA]]
- [[Analysis (the DFT)#The basic principle|The basic principle]]
- [[Analysis (the DFT)#Sampling, the input data|Sampling: the input data]]
- [[Analysis (the DFT)#The Discrete Fourier Transform (DFT) formula|The DFT formula]]
- [[Analysis (the DFT)#The analysis engine and Euler|The analysis engine and Euler]]

### 5. [[Drawing|Synthesis (the drawing): stacking the epicycles]]
- [[Drawing#The final Discrete Fourier Series formula|The final Discrete Fourier Series formula]]
- [[Drawing#How it works visually, the chaining algorithm|How it works visually: the chaining algorithm]]

### 6. [[C++ Program|The C++ program]]
