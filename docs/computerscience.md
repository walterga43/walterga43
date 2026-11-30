# Computer Science

$LaTeX{}$ is often used within Computer Science for classes such as Discrete Math, Combinatorics, and other proof-based classes. Reading the math for these classes without $LaTeX{}$ can be long and confusing.

You often use inline $LaTeX{}$ in Computer Science to make proofs easier to read.

> [!TIP]
> Inline $LaTeX{}$ is a symbol--such as $x_2$--surrounded by text. It is created by enclosing your desired symbols in dollar signs. **Example:** `$x_2$` $\rightarrow x_2$

| #   | Symbol                                              | Meaning                         | $LaTeX{}$ code                                            |
| --- | --------------------------------------------------- | ------------------------------- | --------------------------------------------------------- |
| 1   | $\frac{a}{b}$                                       | Fraction                        | `\frac{a}{b}`                                             |
| 2   | $x^{n}$                                             | Superscript (exponent)          | `x^{n}`                                                   |
| 3   | $x_{i}$                                             | Subscript                       | `x_{i}`                                                   |
| 4   | $\infty$                                            | Infinity                        | `\infty`                                                  |
| 5   | $\alpha$ $\beta$ $\theta$ $\lambda$                 | Greek letters                   | `\alpha`, `\beta`, `\theta`, `\lambda`                    |
| 6   | $\leq$ $\geq$ $\neq$ $=$ $\equiv$ $\cong$ $\approx$ | Inequalities                    | `\leq`, `\geq`, `\neq`, `=`, `\equiv`, `\cong`, `\approx` |
| 7   | $\times$ $\cdot$ $+$ $-$                            | Operations                      | `\times`, `\cdot`, `+`, `-`                               |
| 8   | $\rightarrow$                                       | Right arrow (implies / maps to) | `\rightarrow` (or `\to`)                                  |
| 9   | $\in$ $\subset$ $\subseteq$                         | Element of                      | `\in`, `\subset`, `\subseteq`                             |
| 10  | $\mathbb{R}$, $\mathbb{Z}$, $\mathbb{N}$            | Common Sets                     | `\mathbb{R}`,`\mathbb{Z}`, `\mathbb{N}`                   |

In Computer Science, $LaTeX{}$ can also be used to denote algorithms, boolean logic, sets and relations, and pseudocode.

> [!TIP]
> Boolean Logic is very prevalent in proofs and truth tables.

#### Boolean Logic:

| Symbol | Meaning | $LaTeX{}$ Code |
| ---------- | -------------------------------------------------------------------------------- | -------------- |
| $\land$ | **Conjunction:** True and only if both inputs are True. | `$\land$` |
| $\lor$ | **Disjunction:** True if at least one input is True. | `$\lor$` |
| $\neg$ | **NOT:** If $A$ is True than $\neg A$ if False and vice versa. | `$\neg$` |
| $\oplus$ | **Exclusive OR:** Only yields True if the inputs are different. | `$\oplus$` |
| $\implies$ | **Implies:** Yields False only when a True premise leads to a False conclusion. | `$\implies$` |
| $\iff$ | **Biconditional:** Yields True only when both inputs have the exact same truth value. | `$\iff$` |
| $\top$ | **Tautology:** A statement that is always inherently True under all conditions. | `$\top$` |
| $\bot$ | **Contradiction:** A statement that is always inherently False under all conditions. | `$\bot$` |

### Tables

As mentioned above, boolean logic can be very helpful in truth tables.

To create truth tables, you need to know how to create tables and how to use $LaTeX{}$ with them. Tables only have **two** requirements: the use of `|` and `-` to create the basic structure. Other than that, you may edit them freely!

1. The first row of a table--usually where you find your column headers--is going to look like this in `.md` and `.tex` files:

```
| Column 1 | Column 2 | Column 3 | And so on ... |
| -------- | -------- | -------- | ------------- |
```

to create:

| Column 1 | Column 2 | Column 3 | And so on ... |
| -------- | -------- | -------- | ------------- |

2. The following rows are made of continuing vertical bars to identify the start and end of columns. After the first full dashed line, it is no longer needed to indicate new rows. So, to create extra rows you need to write:

```
| OLD Column 1 | OLD Column 2 | OLD Column 3 | OLD And so on ... |
| ------------ | ------------ | ------------ | ----------------- |
| Row 1 | Row 1 | Row 1 | Row 1 |
| Row 2 | Row 2 | Row 2 | Row 2 | Row 2|

```

to create:

| OLD Column 1 | OLD Column 2 | OLD Column 3 | OLD And so on ... |
| ------------ | ------------ | ------------ | ----------------- |
| Row 1 | Row 1 | Row 1 | Row 1 |
| Row 2 | Row 2 | Row 2 | Row 2 |

> [!NOTE]
> Notice how the column lines are aligned for the column names and dashes but not any of the rows? This is a unique feature of tables where you **do not** have to align any aspect of the tables, and it will format the table in a presentable manner by itself. The alignment of rows is a personal preference, not a requirement. 3. Once you have your table, you can add whatever you'd like in it. This includes images, hyperlinks, inline styles, lists, and more. This section, though, focuses on inline and display $LaTeX{}$.

    - To add inline $LaTeX{}$ you'd follow the normal procedure for inline, just in a table!

| With Text                              | Example                                  | Alone   | Example |
| -------------------------------------- | ---------------------------------------- | ------- | ------- |
| This is AND $\land$ a Boolean Operator | `This is AND $\land$ a Boolean Operator` | $\land$ | `\land` |

Now you can create Truth Tables:

| $P$ | $Q$ | $P \land Q$ | $P \lor Q$ | $P \implies Q$ |
| :---: | :---: | :---: | :---: | :---: |
| T | T | T | T | T |
| T | F | F | T | F |
| F | T | F | T | T |
| F | F | F | F | T |
