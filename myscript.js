/* WEBSITE NAVIGATION */

function showSection(section) {
    document.getElementById("home").style.display = "none";
    document.getElementById("page-nutrition").style.display = "none";
    document.getElementById("page-lifestyle").style.display = "none";
    document.getElementById("page-recipes").style.display = "none";
    document.getElementById("page-videos").style.display = "none";
    document.getElementById("page-contacts").style.display = "none";
    
    document.getElementById(section).style.display = "block";
            
    if (section == "home") {
        document.getElementById("home").style.display = "";
    }

    document.getElementById("nav-home").style.textDecoration = "none";
    document.getElementById("nav-page-nutrition").style.textDecoration = "none";
    document.getElementById("nav-page-lifestyle").style.textDecoration = "none";
    document.getElementById("nav-page-recipes").style.textDecoration = "none";
    document.getElementById("nav-page-videos").style.textDecoration = "none";
    document.getElementById("nav-page-contacts").style.textDecoration = "none";
    
    document.getElementById("nav-" + section).style.textDecoration = "underline";

    document.getElementById("nav-home").style.fontWeight = "normal";
    document.getElementById("nav-page-nutrition").style.fontWeight = "normal";
    document.getElementById("nav-page-lifestyle").style.fontWeight = "normal";
    document.getElementById("nav-page-recipes").style.fontWeight = "normal";
    document.getElementById("nav-page-videos").style.fontWeight = "normal";
    document.getElementById("nav-page-contacts").style.fontWeight = "normal";
    
    document.getElementById("nav-" + section).style.fontWeight = "bold";
}

/* COOKIE BANNER */

function chooseCookies(choice) {
    document.getElementById("cookie-banner").style.display = "none";
}