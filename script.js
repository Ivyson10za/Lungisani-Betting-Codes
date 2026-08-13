// MOBILE MENU

function toggleMenu() {
    const nav = document.querySelector("nav");
    nav.classList.toggle("active");
}


// BETTING CODE POPUP

function showCode(code) {

    alert(
        "🔥 LUNGISANI BETTING CODE 🔥\n\n" +
        "Your betting code is:\n\n" +
        code +
        "\n\n" +
        "Always bet responsibly."
    );

}


// CLOSE MOBILE MENU WHEN LINK IS CLICKED

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        document.querySelector("nav").classList.remove("active");

    });

});


// SIMPLE SCROLL ANIMATION

const cards = document.querySelectorAll(".bet-card");

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },

    {
        threshold: 0.15
    }

);


cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
    card.style.transition = "0.6s ease";

    observer.observe(card);

});
