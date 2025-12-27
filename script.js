document.querySelectorAll(".elem").forEach(elem => {
    const img = elem.querySelector("img");

    elem.addEventListener("mouseenter", () => {
        img.style.opacity = 1;
    });

    elem.addEventListener("mouseleave", () => {
        img.style.opacity = 0;
    });

    elem.addEventListener("mousemove", (e) => {
        img.style.left = e.clientX + "px";
        img.style.top = e.clientY + "px";
    });
});

