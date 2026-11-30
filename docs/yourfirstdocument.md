# Your First Document (.tex)

##### Where to Write $LaTeX{}$

To turn your code into a finished PDF, you need a $LaTeX{}$ editor. We recommend [Overleaf](https://www.overleaf.com), a free online editor that works right in your browser, so there is nothing to install.

Every $LaTeX{}$ document starts with a preamble that tells the editor what kind of document you are making and what packages need to be loaded.

##### Example

```
\documentclass[12pt, letterpaper]{article}
\usepackage{amsmath}
\usepackage{amssymb}

\title{My First LaTeX Document}
\author{Your Name}
\date{\today}

\begin{document}
\maketitle

\section{Introduction}
This is my first paragraph. Inline math looks like $x^2 + y^2 = z^2$. % Inline math

\section{Problem 1}
Display math gets its own line:
\[
  \int_{0}^{1} x^2 \, dx = \frac{1}{3}  % Display math
\]

\end{document}
```

`\documentclass` is used to determine the type of document you are creating. For nearly all homework assignments `{article}` is what you should use.

`\usepackage` loads extra tools. amsmath gives you better equation formatting, and amssymb is needed for symbols like $\mathbb{R}$.

> [!WARNING]
> Forgetting to set a document class or define used packages can cause certain $LaTeX{}$ functions to not be recognized by your .tex file!

`\title`, `\author`, and `\date` only store information. Nothing will show up until you call `\maketitle` inside the document.

`\section{}` creates a numbered heading, which makes it easy to split homework into Problem 1, Problem 2, etc.

##### Inline vs. Display Math

- Inline math goes between single dollar signs, like $x^2$, and stays in the same line as your text.
- Display math goes between \[ and \] and is centered on its own line.
  To show work step by step, use align\* and put & before each = so they line up:

```
\begin{align*}
  2x + 3 &= 7 \\
  2x &= 4 \\
  x &= 2
\end{align*}
```

\begin{align*}
2x + 3 &= 7 \\
2x &= 4 \\
x &= 2
\end{align*}

Quick-Reference Cheat Sheet:

| #   | Symbol                                              | Meaning                         | $LaTeX{}$ code                                                      |
| --- | --------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------- |
| 1   | $\frac{a}{b}$                                       | Fraction                        | `\frac{a}{b}`                                                       |
| 2   | $\sqrt{x}$                                          | Square root                     | `\sqrt{x}`                                                          |
| 3   | $x^{n}$                                             | Superscript (exponent)          | `x^{n}`                                                             |
| 4   | $x_{i}$                                             | Subscript                       | `x_{i}`                                                             |
| 5   | $\sum_{i=1}^{n} a_i$                                | Summation                       | `\sum_{i=1}^{n} a_i`                                                |
| 6   | $\int_{a}^{b} f(x)\,dx$                             | Integral                        | `\int_{a}^{b} f(x)\,dx`                                             |
| 7   | $\infty$                                            | Infinity                        | `\infty`                                                            |
| 8   | $\alpha$ $\beta$ $\theta$ $\lambda$                 | Greek letters                   | `\alpha`, `\beta`, `\theta`, `\lambda`                              |
| 9   | $\leq$ $\geq$ $\neq$ $=$ $\equiv$ $\cong$ $\approx$ | Inequalities                    | `\leq`, `\geq`, `\neq`, `=`, `\equiv`, `\cong`, `\approx`           |
| 10  | $\times$ $\cdot$ $+$ $-$                            | Operations                      | `\times`, `\cdot`, `+`, `-`                                         |
| 11  | $\rightarrow$                                       | Right arrow (implies / maps to) | `\rightarrow` (or `\to`)                                            |
| 12  | $\in$ $\subset$ $\subseteq$                         | Set Theory                      | `\in`, `\subset`, `\subseteq`                                       |
| 13  | $\lim_{x \to 0} f(x)$                               | Limit                           | `\lim_{x \to 0} f(x)`                                               |
| 14  | $\frac{\partial f}{\partial x}$                     | Partial derivative              | `\frac{\partial f}{\partial x}`                                     |
| 15  | $n \choose k$, $\begin{bmatrix}x \\y\end{bmatrix}$  | Binomials and Matrices          | `n \choose k` or `\binom{n}{k}`,`\begin{bmatrix}x \\y\end{bmatrix}` |
| 16  | $\mathbb{R}$, $\mathbb{Z}$, $\mathbb{N}$            | Common Sets                     | `\mathbb{R}`,`\mathbb{Z}`, `\mathbb{N}`                             |
