const quotes = [
  "The best way to get started is to quit talking and begin doing. — Walt Disney",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "Don’t watch the clock; do what it does. Keep going. — Sam Levenson",
  "Dream big and dare to fail. — Norman Vaughan",
  "It always seems impossible until it’s done. — Nelson Mandela",
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "Hard work beats talent when talent doesn’t work hard. — Tim Notke",
  "Your time is limited, so don’t waste it living someone else’s life. — Steve Jobs",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Success usually comes to those who are too busy to be looking for it. — Henry David Thoreau",
  "Don’t be afraid to give up the good to go for the great. — John D. Rockefeller",
  "The future belongs to those who believe in the beauty of their dreams. — Eleanor Roosevelt",
  "Start where you are. Use what you have. Do what you can. — Arthur Ashe",
  "Opportunities don't happen. You create them. — Chris Grosser",
  "Doubt kills more dreams than failure ever will. — Suzy Kassem",
  "Stay hungry, stay foolish. — Steve Jobs",
  "Small steps every day lead to big results.",
  "If you want to achieve greatness, stop asking for permission.",
  "Discipline is the bridge between goals and accomplishment. — Jim Rohn"
];

function generateQuote(){
const text=document.getElementById("quote");
const index=Math.floor(Math.random()*quotes.length);
text.textContent=quotes[index];
}
setInterval(generateQuote,5000);