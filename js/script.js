(function () {
    "use strict";

    var banner = document.getElementById("banner");
    var can = document.getElementById("can");

    /* 1) Parallax – předměty reagují na pohyb kurzoru */
    function setParallax(x, y) {
        banner.style.setProperty("--mx", x.toFixed(3));
        banner.style.setProperty("--my", y.toFixed(3));
    }

    banner.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var r = banner.getBoundingClientRect();
        setParallax(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
    });

    banner.addEventListener("pointerleave", function () { setParallax(0, 0); });

    /* 2) Otočení plechovky – hover na počítači, klepnutí / Enter na mobilu */
    function flip(state) {
        can.classList.toggle("is-flipped", state);
    }

    var canHover = window.matchMedia("(hover: hover)");

    can.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") flip(true); });
    can.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") flip(false); });

    can.addEventListener("click", function (e) {
        if (!canHover.matches || e.detail === 0) flip(!can.classList.contains("is-flipped"));
    });

    can.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flip(!can.classList.contains("is-flipped"));
        }
    });
})();
