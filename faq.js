const accordionItems = document.querySelectorAll(".accordion__item");

accordionItems.forEach((item) => {
    const button = item.querySelector(".accordion__button");
    const panel = item.querySelector(".accordion__panel");

    const setOpenState = (isOpen) => {
        item.setAttribute("aria-expanded", isOpen);
        button.setAttribute("aria-expanded", isOpen);
        panel.setAttribute("aria-hidden", !isOpen);
        panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : 0;
    };

    button.addEventListener("click", () => {
        const isOpen = item.getAttribute("aria-expanded") === "true";
        accordionItems.forEach((other) => {
            if (other !== item) {
                const otherPanel = other.querySelector(".accordion__panel");
                other.setAttribute("aria-expanded", false);
                other.querySelector(".accordion__button").setAttribute("aria-expanded", false);
                otherPanel.setAttribute("aria-hidden", true);
                otherPanel.style.maxHeight = 0;
            }
        });
        setOpenState(!isOpen);
    });

    setOpenState(false);
});

