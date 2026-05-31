let words = ["Довод","Сантиметр"];
for (let i = 0; i < words.length; i++) {
  let word = words[i];
let normalized = word.toLowerCase();
normalized = normalized.replaceAll("", "");
let reversed = normalized.split("").reverse().join("");
if (normalized === reversed) {
  console.log (`Слово ${word} является палиндромом`);
} else {
  console.log (`Слово ${word} не является палиндромом`);
}
}