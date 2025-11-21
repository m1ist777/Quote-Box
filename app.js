  function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  }

  document.getElementById('new-quotes').addEventListener('click', () => {
    const randomQuote = getRandomQuote();
    document.querySelector('.quote-text').textContent = `"${randomQuote.text}"`;
    document.querySelector('.quote-author').textContent = `- ${randomQuote.author}`;
  });

  const quotes = [
    { text: "What is better? To be born good or to overcome your evil nature through great effort?", author: "Paarthurnax, Skyrim" },
    { text: "The weak are meat and the strong do eat.", author: "Conan the Barbarian" },
    { text: "Get over here!", author: "Scorpion, Mortal Kombat" },
    { text: "I am vengeance, I am the night!", author: "Batman" },
    { text: "It's not who I am underneath, but what I do that defines me.", author: "Batman" },
    { text: "With great power comes great responsibility.", author: "Spider-Man" },
    { text: "Why so serious?", author: "The Joker" },
    { text: "I find your lack of faith disturbing.", author: "Darth Vader" },
    { text: "May the Force be with you.", author: "Star Wars" },
    { text: "I'll be back.", author: "The Terminator" }
  ];

  const quoteText = document.getElementById('quote-text');
  const newQuoteBtn = document.getElementById('new-quotes');

  newQuoteBtn.addEventListener("click", function(){
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.innerText = quotes[randomIndex].text;
  })