// Adapted from Deqian Kong's homepage. Pick a new pose and position on each visit.
(() => {
    const cat = document.querySelector(".tailpiece .cat");
    const poses = ["up", "peek", "ears", "tilt", "blep", "happy", "tail",
        "watch", "wink", "meow", "nap", "pounce", "bat", "stroll"];
    let previousPose;
    let previousX;
    try {
        [previousPose, previousX] = (sessionStorage.getItem("footer-cat") || "").split(" ");
    } catch {
        // Storage is optional. The cat can still choose a pose on this visit.
    }

    const choices = poses.filter(pose => pose !== previousPose);
    const pose = choices[Math.floor(Math.random() * choices.length)];
    let x = Math.random();
    while (Math.abs(x - previousX) < 0.25) {
        x = Math.random();
    }
    cat.dataset.pose = pose;
    cat.style.setProperty("--x", x.toFixed(3));
    cat.style.setProperty("--go", x < 0.5 ? 1 : -1);
    if (Math.random() < 0.5) cat.dataset.flip = "";
    try {
        sessionStorage.setItem("footer-cat", `${pose} ${x.toFixed(3)}`);
    } catch {
        // Remembering the last visit requires storage.
    }

    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        cat.dataset.wait = "";
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                delete cat.dataset.wait;
                observer.disconnect();
            }
        }, { threshold: 0.6 });
        observer.observe(cat.parentElement);
    }
})();
