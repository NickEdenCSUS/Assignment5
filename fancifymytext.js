function ButtonAlert() {
    //alert
    alert("Hello, world!");
}

function BiggerFont() {
    //alert
    alert("Bigger!");
    //change font size
    document.getElementById("textarea").style.fontSize = "24pt";
}

function FancyShmancy() {
    //change font
    alert("bold");
    document.getElementById("textarea").style.fontWeight = "bold";
    document.getElementById("textarea").style.textDecoration = "underline";
    document.getElementById("textarea").style.color = "blue";

}

function BoringBetty() {
    //revert changes
    alert("revert");
    document.getElementById("textarea").style.fontWeight = "normal";
    document.getElementById("textarea").style.textDecoration = "none";
    document.getElementById("textarea").style.color = "black";
}

function Moo() {
    //alert
    alert("moo");
    //captialize string
    document.getElementById("textarea").style.textTransform = "uppercase";
    //add moo suffix
    const textarea = document.getElementById("textarea");
    const textareaString = textarea.value;
    const parts = textareaString.split(".");
    const join = parts.join("Moo")

    textarea.value = join;
}