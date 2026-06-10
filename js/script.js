const text =
"Hey Husband ❤️ Welcome to the little world I created for you.";

let i = 0;

function typeWriter() {

    if(i < text.length){

        document.getElementById("typing")
        .innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,70);
    }
}

window.onload = () => {

    typeWriter();

};

function startJourney(){

    window.location.href =
    "pages/beginning.html";
}