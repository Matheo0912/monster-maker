const colors = ["Aqua", "Azure", "Black", "Blue", "BlueViolet", "Brown", "Chocolate", "Cornsilk", "Crimson", "Cyan", "DarkBlue", "Gold", "DarkGray", "Crimson", "DeepSkyBlue", "DimGray", "Pink", "HotPink",]

let face = document.getElementById("face-btn")

let color = document.getElementById("color-btn")

let horns = document.getElementById("horns-btn")

let tail = document.getElementById("tail-btn")

var monface = [
    "face-0.png",
    "face-1.png",
    "face-2.png",
    "face-3.png",
    "face-4.png",
    "face-5.png"
]

var monfaceIndex = 0;
var imgElement = document.getElementById("face")

face.addEventListener("click", function () {
    monfaceIndex++;
    if (monfaceIndex >= monface.length) {
        monfaceIndex = 0;
    }

    imgElement.src = monface [monfaceIndex]
})

var colorindex = 0;
var colorelement = document.querySelectorAll(".monster-body")[0];

color.addEventListener("click", function () {
    colorindex = (colorindex + 1) % colors.length;

    document.documentElement.style.setProperty(
        "--color-monster",
        colors[colorindex]
    );
});

var colorindex = 0;
var colorelement = document.querySelectorAll(".monster-body")[0];

horns.addEventListener("click", function () {
    colorindex = (colorindex + 1) % colors.length;

    document.documentElement.style.setProperty(
        "--color-horns",
        colors[colorindex]
    );
});

var colorindex = 0;
var colorelement = document.querySelectorAll(".monster-body")[0];

tail.addEventListener("click", function () {
    colorindex = (colorindex + 1) % colors.length;

    document.documentElement.style.setProperty(
        "--color-tail",
        colors[colorindex]
    );
});