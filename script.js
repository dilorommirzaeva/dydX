document.addEventListener("DOMContentLoaded", function () {


    const slider = document.querySelector(".cards-slider")
    const nextBtn = document.getElementById("nextBtn")
    const prevBtn = document.getElementById("prevBtn")

    function checkButtons() {
        if (slider.scrollLeft <= 0) {
            prevBtn.classList.remove("show")
        } else {
            prevBtn.classList.add("show")
        }
    }

    nextBtn.addEventListener("click", () => {
        slider.scrollLeft += 374
        setTimeout(checkButtons, 300)
    })

    prevBtn.addEventListener("click", () => {
        slider.scrollLeft -= 374
        setTimeout(checkButtons, 300)
    })

    checkButtons()


    
    const mobileNavBtn = document.getElementById("mobile-nav");
    const navMenu = document.querySelector(".nav");
    const navLinks = document.querySelectorAll(".nav-link");

    // 1. Открытие/закрытие меню при клике на три полосочки
    mobileNavBtn.addEventListener("click", function() {
        mobileNavBtn.classList.toggle("active");
        navMenu.classList.toggle("active");
        
        // Запрещаем прокрутку страницы под открытым меню
        if (navMenu.classList.contains("active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    });

    // 2. Закрытие меню при клике на любой раздел сайта
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            mobileNavBtn.classList.remove("active");
            navMenu.classList.remove("active");
            document.body.style.overflow = "auto"; // Возвращаем прокрутку
        });
    });

});