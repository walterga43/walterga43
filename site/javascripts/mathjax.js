window.MathJax = {
    tex: {
        inlineMath: [["\\(", "\\)"]],
        displayMath: [["\\[", "\\]"]],
        processEscapes: true,
        processEnvironments: true,
        macros: {
            LaTeX: "\\mathrm{L\\kern-.36em\\raise.3ex\\scriptstyle{A}\\kern-.15em T\\kern-.1667em\\lower.7ex\\scriptstyle{E}\\kern-.125em X}"
        }
    },
    options: {
        ignoreHtmlClass: ".*|",
        processHtmlClass: "arithmatex|md-ellipsis"
    }
};
  
document$.subscribe(() => { 
    MathJax.startup.output.clearCache()
    MathJax.typesetClear()
    MathJax.texReset()
    MathJax.typesetPromise()
})