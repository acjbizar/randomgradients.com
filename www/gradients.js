(function () {
    "use strict";

    var shuffle = document.getElementById("shuffle");
    var surface = document.documentElement;

    function randomColor() {
        var letters = "0123456789ABCDEF";
        var color = "#";
        for (var i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    function randomGradient() {
        var radial = Math.random() > 0.5;
        var count = Math.random() > 0.5 ? 2 : 3;
        var vertical = !radial && Math.random() > 0.5;
        var colors = [];
        for (var i = 0; i < count; i++) {
            colors.push(randomColor());
        }
        var stops = colors.join(", ");
        var standard = radial
            ? "radial-gradient(ellipse at center, " + stops + ")"
            : "linear-gradient(to " + (vertical ? "bottom" : "right") + ", " + stops + ")";
        var prefixed = radial
            ? "radial-gradient(center, ellipse cover, " + stops + ")"
            : "linear-gradient(" + (vertical ? "top" : "left") + ", " + stops + ")";

        // Solid color for browsers without CSS gradients. Clear any previous
        // image before trying the standard and historical gradient syntaxes.
        surface.style.backgroundColor = colors[0];
        surface.style.backgroundImage = "none";
        var candidates = [standard, "-webkit-" + prefixed, "-moz-" + prefixed,
            "-o-" + prefixed, "-ms-" + prefixed];
        for (var j = 0; j < candidates.length; j++) {
            surface.style.backgroundImage = candidates[j];
            if (surface.style.backgroundImage !== "none" && surface.style.backgroundImage !== "") {
                break;
            }
        }
    }

    // One native activation covers mouse, touch and keyboard. No touchstart,
    // pointerup, debounce or device detection is required.
    shuffle.onclick = randomGradient;
    randomGradient();
}());
