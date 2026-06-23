window.addEventListener("scroll",()=>{

    const cards =
    document.querySelectorAll(
        ".project-card,.skill-card"
    );

    cards.forEach(card=>{

        const position =
        card.getBoundingClientRect().top;

        const screen =
        window.innerHeight;

        if(position < screen-100){
            card.classList.add("show");
        }

    });

});

const observer =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document
.querySelectorAll("section")
.forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});