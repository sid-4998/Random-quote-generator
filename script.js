async function getRandomQuote() {
    try {
        document.getElementById("quote").innerHTML = "Loading...";
        document.getElementById("author").innerHTML = "";
        const response = await fetch("https://dummyjson.com/quotes/random");
        const data = await response.json();
        displayQuote(data.quote, data.author);
    } catch(error) {
        console.log(error);
    }   
}
function displayQuote(quote, author) {
    document.getElementById("quote").innerHTML = `<q>${quote}</q>`;
    document.getElementById("author").innerHTML = `-${author}`;
}
document.querySelector(".btn").addEventListener('click', getRandomQuote);
