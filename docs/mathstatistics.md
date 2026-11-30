# Math & Statistics

$LaTeX{}$ is widely used in Mathematics and Statistics courses, particularly in classes like Calculus, Linear Algebra, Probability, and Mathematical Statistics. These subjects often involve complex equations, notations, formulae, and proofs that can be difficult to format using traditional word processors.

> [!TIP]
> $LaTeX{}$ codes can be combined and stacked, allowing you to create complex formulae, for example:
> $y = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a}$
> is created by nesting a plus-or-minus `\pm`, a superscript `x^{}`, and a square root `\sqrt{}` within a fraction `\frac{}{}`

#### General Mathematical Notations:

| #   | Symbol                                              | Meaning                | $LaTeX{}$ code                                            |
| --- | --------------------------------------------------- | ---------------------- | --------------------------------------------------------- |
| 1   | $\frac{a}{b}$                                       | Fraction               | `\frac{a}{b}`                                             |
| 2   | $\sqrt{x}$                                          | Square root            | `\sqrt{x}`                                                |
| 3   | $x^{n}$                                             | Superscript (exponent) | `x^{n}`                                                   |
| 4   | $x_{i}$                                             | Subscript              | `x_{i}`                                                   |
| 5   | $\sum_{i=1}^{n} a_i$                                | Summation              | `\sum_{i=1}^{n} a_i`                                      |
| 6   | $\infty$                                            | Infinity               | `\infty`                                                  |
| 7   | $\alpha$ $\beta$ $\theta$ $\lambda$                 | Greek letters          | `\alpha`, `\beta`, `\theta`, `\lambda`                    |
| 8   | $\leq$ $\geq$ $\neq$ $=$ $\equiv$ $\cong$ $\approx$ | Inequalities           | `\leq`, `\geq`, `\neq`, `=`, `\equiv`, `\cong`, `\approx` |
| 9   | $\times$ $\cdot$ $+$ $-$ $\pm$                      | Operations             | `\times`, `\cdot`, `+`, `-` `\pm`                         |
| 10  | $\in$ $\subset$ $\subseteq$                         | Element of             | `\in`, `\subset`, `\subseteq`                             |
| 11  | $\mathbb{R}$, $\mathbb{Z}$, $\mathbb{N}$            | Common Sets            | `\mathbb{R}`,`\mathbb{Z}`, `\mathbb{N}`                   |

### Calculus

Calculus relies heavily on $LaTeX{}$ because it involves derivatives, integrals, limits, and other expressions that can become difficult to read when written in plain text.

Some common examples include:

| Concept             | Example                         | $LaTeX{}$ Code                  |
| ------------------- | ------------------------------- | ------------------------------- |
| Derivative          | $\frac{dy}{dx}$                 | `\frac{dy}{dx}`                 |
| $2^{nd}$ Derivative | $\frac{d^2y}{dx^2}$             | `\frac{d^2y}{dx^2}`             |
| Partial derivative  | $\frac{\partial f}{\partial x}$ | `\frac{\partial f}{\partial x}` |
| Definite Integral   | $\int_0^b f(x)\,dx$             | `\int_0^b f(x)\,dx`             |
| Limit               | $\lim_{x\to\infty} f(x)$        | `\lim_{x\to\infty} f(x)`        |

> [!TIP]
> When showing your work for a derivative, you can use align\* to organize each step:
>
> ```
> \begin{align*}
> f(x) &= x^2 + 3x \\
> f'(x) &= 2x + 3
> \end{align*}
> ```
>
> $\begin{align*}
> f(x) &= x^2 + 3x \\
> f'(x) &= 2x + 3
> \end{align*}$
>
> This produces aligned equations that make your work easy to follow.

### Linear Algebra

Linear Algebra uses matrices, vectors, and systems of equations. $LaTeX{}$ makes these especially easy to format using environments such as bmatrix and pmatrix.

#### Example:

```
\begin{bmatrix}
1 & 2 \\
3 & 4
\end{bmatrix}
```

Produces:

$\begin{bmatrix}
1 & 2 \\
3 & 4
\end{bmatrix}$

You can also use a `\det(A)` to represent the determinant of a matrix, or `\vec{v}` to represent a vector.

### Probability and Statistics

Probability and Statistics use $LaTeX{}$ to represent distributions, probabilities, expected values, and statistical formulae.

| Concept                 | Example                 | $LaTeX{}$ Code                  |
| ----------------------- | ----------------------- | ------------------------------- |
| Probability             | $P(A)$                  | `P(A)`                          |
| Conditional Probability | $P(A\mid B)$            | `P(A\mid B)`                    |
| Expected Value          | $E[X]$                  | `E[X]`                          |
| Variance                | $\operatorname{Var}(X)$ | `\operatorname{Var}(X)`         |
| Standard Deviation      | $\sigma$                | `\sigma`                        |
| Normal Distribution     | $X\sim N(\mu,\sigma^2)$ | `X\sim N(\mu,\sigma^2)`         |
| Binomials               | $\binom{n}{k}$          | `n \choose k` or `\binom{n}{k}` |

These tools are particularly useful when writing statistical proofs, showing calculations, or presenting probability distributions in homework assignments.
