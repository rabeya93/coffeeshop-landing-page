const hamburger = document.getElementById ("hamburger");
const navItems = document.querySelectorAll(".nav-item")

hamburger.addEventListener ("click", function () {
    navItems.forEach (function(item) {
        item.classList.toggle('open')
    });
});

navItems.forEach(function(item) {
    item.addEventListener ('click', function() {
        navItems.forEach(function(i) {
            i.classList.remove('open');
        });
    });
});