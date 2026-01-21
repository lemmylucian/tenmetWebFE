// Lock scrolling while preloader is active
document.body.classList.add("preloader-active");

window.addEventListener("load", function() {
    // Keep preloader visible for 10 seconds AFTER site has loaded
    setTimeout(() => {
        document.getElementById("preloader").classList.add("hide");

        // Unlock scrolling
        document.body.classList.remove("preloader-active");
    }, 10000); // 10000 = 10 seconds
});