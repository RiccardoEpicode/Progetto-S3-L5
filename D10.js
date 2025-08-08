/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che 
non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema 
operativo (se utilizzi macOS o Linux)
*/

// JS Basics

/* ESERCIZIO A
  Crea una variabile chiamata "sum" e assegnaci il risultato della somma tra i valori 
  10 e 20.
*/

let sum = 18;

/* ESERCIZIO B
  Crea una variabile chiamata "random" e assegnaci un numero casuale tra 0 e 20 
  (deve essere generato dinamicamente a ogni esecuzione).
*/

let random = 8;

/* ESERCIZIO C
  Crea una variabile chiamata "me" e assegnaci un oggetto contenente le seguenti proprietà: 
  name = il tuo nome, surname = il tuo cognome, age = la tua età.

*/

let me = {
  name: "Riccardo",
  surname: "Reali",
  age: 34,
};

console.log(me);

/* ESERCIZIO D
  Crea del codice per rimuovere programmaticamente la proprietà "age" 
  dall'oggetto precedentemente creato.
*/

console.log("---------");
console.log("ESERCIZIO D");
console.log("---------");

console.log(`La mia eta' e': ${me.age}`);
console.log("");
const senzaAge = delete me.age;

console.log(`L'ogetto senza la proprieta age risulta essere:`, me);

console.log("---------");

/* ESERCIZIO E
  Crea del codice per aggiungere programmaticamente all'oggetto precedentemente 
  creato un array chiamato "skills", contenente i linguaggi di programmazione che conosci.
*/

console.log("ESERCIZIO E");
console.log("---------");

let skills = [];
skills.push("Javascript", "C#");
me.skills = skills;

console.log(me);

console.log("---------");

/* ESERCIZIO F
  Crea un pezzo di codice per aggiungere un nuovo elemento all'array "skills" contenuto 
  nell'oggetto "me".
*/

console.log("ESERCIZIO F");
console.log("---------");

me.skills.push("Python");
console.log(`The new array looks like this: ${JSON.stringify(me)}`);

console.log("---------");

/* ESERCIZIO G
  Crea un pezzo di codice per rimuovere programmaticamente l'ultimo elemento dall'array 
  "skills" contenuto nell'oggetto "me".
*/

console.log("ESERCIZIO G");
console.log("---------");

console.log(
  "Rimuovere l'ultimo elemento e ritornarlo: const lastOnly = me.skills.pop();"
);

const lastOnly = me.skills.pop();

console.log(lastOnly);
console.log(" ");

console.log(
  "Rimuovere l'ultimo elemento e ritornare l'array intero: const last = me.skills.splice(0, 2);"
);

const last = me.skills.splice(0, 2);
console.log(last);

console.log("---------");

// Funzioni

/* ESERCIZIO 1
  Crea una funzione chiamata "dice": deve generare un numero casuale tra 1 e 6.
*/
console.log("Funzioni - ESERCIZIO 1 ");
console.log("---------");

const dice = () => {
  const numeroCasuale = Math.floor(Math.random() * 6 + 1);
  return numeroCasuale;
};

const risultato = dice();

console.log("Il numero casuale generato e': " + risultato);

console.log("---------");

/* ESERCIZIO 2
  Crea una funzione chiamata "whoIsBigger" che riceve due numeri come parametri e ritorna 
  il maggiore dei due.
*/

console.log("Funzioni - ESERCIZIO 2 ");
console.log("---------");

const whoIsBigger = (num1, num2) => {
  // if (num1 > num2) {
  //   return num1;
  // } else if (num2 > num1) {
  //   return num2;
  // } else {
  //   return "Numbers are equal";
  // }
  return num1 > num2 ? num1 : num2 > num1 ? num2 : "The numbers are equal";
};

const risultato2 = whoIsBigger(14, 89);
console.log(`Il numero piu grande in questo case e': ${risultato2}`);

console.log("---------");

/* ESERCIZIO 3
  Crea una funzione chiamata "splitMe" che riceve una stringa come parametro e ritorna 
  un'array contenente ogni parola della stringa.

  Es.: splitMe("I love coding") => ritorna ["I", "Love", "Coding"]
*/
console.log("Funzioni - ESERCIZIO 3 ");
console.log("---------");

const spiltMe = () => {
  const tagliami = "Tagliami per favore";

  return tagliami.toUpperCase().split(" ");
};

const risultato3 = spiltMe();
console.log(risultato3);

console.log("---------");

/* ESERCIZIO 4
  Crea una funzione chiamata "deleteOne" che riceve una stringa e un booleano come parametri.
  Se il valore booleano è true la funzione deve ritornare la stringa senza il primo 
  carattere, altrimenti la deve ritornare senza l'ultimo.
*/

console.log("Funzioni - ESERCIZIO 3 ");
console.log("---------");

const deleteOne = (str, booleano) => {
  return booleano === true ? str.substring(1) : str.slice(0, -1);
};

const risultato4 = deleteOne("Hello World", false);
console.log(`Il risultato in questo caso e': ${risultato4}`);

console.log("---------");

/* ESERCIZIO 5
  Crea una funzione chiamata "onlyLetters" che riceve una stringa come parametro e la 
  ritorna eliminando tutte le cifre numeriche.

  Es.: onlyLetters("I have 4 dogs") => ritorna "I have dogs"
*/

console.log("Funzioni - ESERCIZIO 5");
console.log("---------");

const onlyLetters = (str) => {
  return str.replace(/\s*\d+\s*/g, " ");
};

const risultato5 = onlyLetters("Ho vinto 10 volte");
console.log(risultato5);

/* ESERCIZIO 6
  Crea una funzione chiamata "isThisAnEmail" che riceve una stringa come parametro e 
  ritorna true se la stringa è un valido indirizzo email.
*/

console.log("Funzioni - ESERCIZIO 6");
console.log("---------");
//con regex non lo so fare con simboli e numeri
// e poi metodo test che prende str come parametro
const isThisAnEmail2 = (str) => {
  let regexEmail;
  return regexEmail.test(str);
};

//svolto con inculde():

const isThisAnEmail = (str) => {
  return (
    str.includes("@") &&
    str.includes(".") &&
    str.indexOf("@") > 0 &&
    str.lastIndexOf(".") > str.indexOf("@") + 1
  );
};

console.log(isThisAnEmail("test@example.com"));
console.log(isThisAnEmail("testexample.com"));
/* ESERCIZIO 7
  Scrivi una funzione chiamata "whatDayIsIt" che ritorna il giorno della settimana 
  corrente.
*/
console.log("Funzioni - ESERCIZIO 7");
console.log("---------");

const whatDayIsIt = () => {
  const giorni = [
    "Domenica",
    "Lunedì",
    "Martedì",
    "Mercoledì",
    "Giovedì",
    "Venerdì",
    "Sabato",
  ];
  const time = new Date();
  const giornoSettimana = giorni[time.getDay()];
  return giornoSettimana;
};

const risultato7 = whatDayIsIt();
console.log(risultato7);

console.log("---------");

/* ESERCIZIO 8
  Scrivi una funzione chiamata "rollTheDices" che riceve un numero come parametro.
  Deve invocare la precedente funzione dice() il numero di volte specificato nel parametro, 
  e deve tornare un oggetto contenente una proprietà "sum":
  il suo valore deve rappresentare il totale di tutti i valori estratti con le invocazioni 
  di dice(). L'oggetto ritornato deve anche contenere una proprietà "values", contenente 
  un array con tutti i valori estratti dalle invocazioni di dice().

  Example:
  rollTheDices(3) => ritorna {
      sum: 10
      values: [3, 3, 4]
  }
*/

console.log("Funzioni - ESERCIZIO 8");
console.log("---------");

const rollTheDices = (num3) => {
  let values = [];
  let sum = 0;

  for (let i = 0; i < num3; i++) {
    const valore = dice();
    values.push(valore);
    sum = sum + valore;
  }

  return {
    sum: sum,
    values: values,
  };
};

console.log(rollTheDices(3));

console.log("---------");

/* ESERCIZIO 9
  Scrivi una funzione chiamata "howManyDays" che riceve una data come parametro e 
  ritorna il numero di giorni trascorsi da tale data.
*/

console.log("Funzioni - ESERCIZIO 9");
console.log("---------");

const howManyDays = (date) => {
  const oggi = new Date();
  const datavecchia = new Date(date);
  const differenzaDate = oggi - datavecchia;

  return Math.floor(differenzaDate / (1000 * 60 * 60 * 24));
};

const diffResult = howManyDays("1991-09-08");
console.log(diffResult);

/* ESERCIZIO 10
  Scrivi una funzione chiamata "isTodayMyBirthday" che deve ritornare true se oggi è il 
  tuo compleanno, falso negli altri casi.
*/

console.log("Funzioni - ESERCIZIO 10");
console.log("---------");

const isTodayMyBirthday = () => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  const mybday = { month: 9, day: 8 };

  if (month === mybday.month && day === mybday.day) {
    return true;
  } else {
    return false;
  }
};

const result = isTodayMyBirthday();
console.log(result);

console.log("---------");

// Arrays & Oggetti

// NOTA: l'array "movies" usato in alcuni esercizi è definito alla fine di questo file

const movies = [
  {
    Title: "The Lord of the Rings: The Fellowship of the Ring",
    Year: "2001",
    imdbID: "tt0120737",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg",
  },

  {
    Title: "The Lord of the Rings: The Return of the King",
    Year: "2003",
    imdbID: "tt0167260",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings: The Two Towers",
    Year: "2002",
    imdbID: "tt0167261",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNGE5MzIyNTAtNWFlMC00NDA2LWJiMjItMjc4Yjg1OWM5NzhhXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "Lord of War",
    Year: "2005",
    imdbID: "tt0399295",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTYzZWE3MDAtZjZkMi00MzhlLTlhZDUtNmI2Zjg3OWVlZWI0XkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "Lords of Dogtown",
    Year: "2005",
    imdbID: "tt0355702",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDBhNGJlOTAtM2ExNi00NmEzLWFmZTQtYTZhYTRlNjJjODhmXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings",
    Year: "1978",
    imdbID: "tt0077869",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOGMyNWJhZmYtNGQxYi00Y2ZjLWJmNjktNTgzZWJjOTg4YjM3L2ltYWdlXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1990",
    imdbID: "tt0100054",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOTI2NTQyODk0M15BMl5BanBnXkFtZTcwNTQ3NDk0NA@@._V1_SX300.jpg",
  },
  {
    Title: "The Lords of Salem",
    Year: "2012",
    imdbID: "tt1731697",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjA2NTc5Njc4MV5BMl5BanBnXkFtZTcwNTYzMTcwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Greystoke: The Legend of Tarzan, Lord of the Apes",
    Year: "1984",
    imdbID: "tt0087365",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTM5MzcwOTg4MF5BMl5BanBnXkFtZTgwOTQwMzQxMDE@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1963",
    imdbID: "tt0057261",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOGEwYTlhMTgtODBlNC00ZjgzLTk1ZmEtNmNkMTEwYTZiM2Y0XkEyXkFqcGdeQXVyMzU4Nzk4MDI@._V1_SX300.jpg",
  },
  {
    Title: "The Avengers",
    Year: "2012",
    imdbID: "tt0848228",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Infinity War",
    Year: "2018",
    imdbID: "tt4154756",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Age of Ultron",
    Year: "2015",
    imdbID: "tt2395427",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTM4OGJmNWMtOTM4Ni00NTE3LTg3MDItZmQxYjc4N2JhNmUxXkEyXkFqcGdeQXVyNTgzMDMzMTg@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Endgame",
    Year: "2019",
    imdbID: "tt4154796",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg",
  },
];

/* ESERCIZIO 11
  Scrivi una funzione chiamata "deleteProp" che riceve un oggetto e una stringa come 
  parametri; deve ritornare l'oggetto fornito dopo aver eliminato
  in esso la proprietà chiamata come la stringa passata come secondo parametro.
*/

console.log("Funzioni - ESERCIZIO 11");
console.log("---------");

//DEVO COMMENTARLO PERCHE AVENDO TOLTO L'ANNO POI NON POSSO PROCEDERE

// const deleteProp = (oggetto1, str) => {
//   if (typeof oggetto1 === "object" && oggetto1.length !== undefined) {
//     oggetto1.forEach((item) => delete item[str]);
//   } else {
//     delete oggetto1[str];
//   }
//   return oggetto1;
// };

// console.log(deleteProp(movies, "Year"));

// console.log("---------");

/* ESERCIZIO 12
  Scrivi una funzione chiamata "newestMovie" che trova il film più recente nell'array 
  "movies" fornito.
*/

console.log("Funzioni - ESERCIZIO 12");
console.log("---------");

const newestMovie = (oggetto1) => {
  let filmRecente = oggetto1[0];

  for (let i = 1; i < oggetto1.length; i++) {
    if (parseInt(oggetto1[i].Year) > parseInt(filmRecente.Year)) {
      filmRecente = oggetto1[i];
    }
  }

  return filmRecente;
};

// Uso:
console.log(newestMovie(movies));

console.log("---------");

/* ESERCIZIO 13
  Scrivi una funzione chiamata countMovies che ritorna il numero di film contenuti 
  nell'array "movies" fornito.
*/

console.log("Funzioni - ESERCIZIO 13");
console.log("---------");

const countMovies = (oggetto1) => {
  return oggetto1.length;
};

console.log(`Nell'oggetto sono contenuti ${countMovies(movies)} film.`);

console.log("---------");

/* ESERCIZIO 14
  Scrivi una funzione chiamata "onlyTheYears" che crea un array con solamente gli anni 
  di uscita dei film contenuti nell'array "movies" fornito.
*/

console.log("Funzioni - ESERCIZIO 14");
console.log("---------");

const onlyTheYears = (oggetto1) => {
  let anni = [];

  for (let i = 0; i < oggetto1.length; i++) {
    anni.push(oggetto1[i].Year);
  }

  return anni;
};

console.log(onlyTheYears(movies));

console.log("---------");

/* ESERCIZIO 15
  Scrivi una funzione chiamata "onlyInLastMillennium" che ritorna solamente i film 
  prodotto nel millennio scorso contenuti nell'array "movies" fornito.
*/

console.log("Funzioni - ESERCIZIO 15");
console.log("---------");

const onlyInLastMillennium = (oggetto1) => {
  let result = [];

  for (let i = 0; i < oggetto1.length; i++) {
    let anno = parseInt(oggetto1[i].Year);
    if (anno >= 1900 && anno <= 1999) {
      result.push(oggetto1[i]);
    }
  }

  return result;
};

console.log(onlyInLastMillennium(movies));

console.log("---------");

/* ESERCIZIO 16
  Scrivi una funzione chiamata "sumAllTheYears" che ritorna la somma di tutti gli anni 
  in cui sono stati prodotti i film contenuti nell'array "movies" fornito.
*/

console.log("Funzioni - ESERCIZIO 16");
console.log("---------");

const sumAllTheYears = (oggetto1) => {
  let somma = 0;

  for (let i = 0; i < oggetto1.length; i++) {
    somma += parseInt(oggetto1[i].Year);
  }

  return somma;
};

console.log(sumAllTheYears(movies));

console.log("---------");

/* ESERCIZIO 17
  Scrivi una funzione chiamata "searchByTitle" che riceve una stringa come parametro e 
  ritorna i film nell'array "movies" fornito che la contengono nel titolo.
*/

console.log("Funzioni - ESERCIZIO 17");
console.log("---------");

const searchByTitle = (oggetto1, str) => {
  let result = [];

  for (let i = 0; i < oggetto1.length; i++) {
    if (oggetto1[i].Title.toLowerCase().includes(str.toLowerCase())) {
      result.push(oggetto1[i]);
    }
  }

  return result;
};

console.log(searchByTitle(movies, "lord"));

console.log("---------");

/* ESERCIZIO 18
  Scrivi una funzione chiamata "searchAndDivide" che riceve una stringa come parametro e 
  ritorna un oggetto contenente due array: "match" e "unmatch".
  "match" deve includere tutti i film dell'array "movies" fornito che contengono la 
  stringa fornita all'interno del proprio titolo, mentre "unmatch" deve includere tutti i 
  rimanenti.
*/

console.log("Funzioni - ESERCIZIO 18");
console.log("---------");

const searchAndDivide = (oggetto1, str) => {
  let result = {
    match: [],
    unmatch: [],
  };

  for (let i = 0; i < oggetto1.length; i++) {
    if (oggetto1[i].Title.toLowerCase().includes(str.toLowerCase())) {
      result.match.push(oggetto1[i]);
    } else {
      result.unmatch.push(oggetto1[i]);
    }
  }

  return result;
};

console.log(searchAndDivide(movies, "the"));

console.log("---------");

/* ESERCIZIO 19
  Scrivi una funzione chiamata "removeIndex" che riceve un numero come parametro e ritorna 
  l'array "movies" fornito privo dell'elemento nella posizione ricevuta come parametro.
*/

console.log("Funzioni - ESERCIZIO 19");
console.log("---------");

const removeIndex = (oggetto1, index) => {
  let copia = [...oggetto1];
  copia.splice(index, 1);
  return copia;
};

console.log(removeIndex(movies, 2));

console.log("---------");

// DOM (nota: gli elementi che selezionerai non si trovano realmente nella pagina)

/* ESERCIZIO 20
  Scrivi una funzione per selezionare l'elemento dotato di id "container" all'interno 
  della pagina.
*/

console.log("DOM - ESERCIZIO 20");
console.log("---------");

const selectContainerId = () => {
  return document.getElementById("container");
};

console.log("---------");

/* ESERCIZIO 21
  Scrivi una funzione per selezionare ogni tag <td> all'interno della pagina.
*/

console.log("DOM - ESERCIZIO 21");
console.log("---------");

const selectTdTags = () => {
  return document.getElementsByTagName("td");
};

console.log("---------");

/* ESERCIZIO 22
  Scrivi una funzione che, tramite un ciclo, stampa in console il testo contenuto in ogni 
  tag <td> all'interno della pagina.
*/

console.log("DOM - ESERCIZIO 22");
console.log("---------");

const printTdText = () => {
  const celle = document.getElementsByTagName("td");

  for (let i = 0; i < celle.length; i++) {
    console.log(celle[i].textContent);
  }
};

printTdText();

console.log("---------");

/* ESERCIZIO 23
  Scrivi una funzione per aggiungere un background di colore rosso a ogni link all'interno 
  della pagina.
*/

console.log("DOM - ESERCIZIO 23");
console.log("---------");

const setRedBackgroundToLinks = () => {
  const links = document.getElementsByTagName("a");

  for (let i = 0; i < links.length; i++) {
    links[i].style.backgroundColor = "red";
  }
};

setRedBackgroundToLinks();

console.log("---------");

/* ESERCIZIO 24
  Scrivi una funzione per aggiungere un nuovo elemento alla lista non ordinata con id 
  "myList".
*/

console.log("DOM - ESERCIZIO 23");
console.log("---------");

console.log("---------");

/* ESERCIZIO 25
  Scrivi una funzione per svuotare la lista non ordinata con id "myList".
*/

const setNewLi = (str) => {
  const getOl = document.getElementById("myList");
  const addLi = document.createElement("li");
  addLi.textContent = str;

  getOl.appendChild(addLi);
};

setNewLi("Buongiorno");
setNewLi("Bonjour");
setNewLi("Good Morning");

/* ESERCIZIO 26
  Scrivi una funzione per aggiungere ad ogni tag <tr> la classe CSS "test"
*/

const trClass = () => {
  const getTr = document.getElementsByTagName("tr");

  for (let i = 0; i < getTr.length; i++) {
    getTr[i].classList.add("test");
  }
};

trClass();

// [EXTRA] JS Avanzato

/* ESERCIZIO 27
  Crea una funzione chiamata "halfTree" che riceve un numero come parametro e costruisce
  un mezzo albero di "*" (asterischi) dell'altezza fornita.

  Esempio:
  halfTree(3)

  *
  **
  ***

*/

/* ESERCIZIO 28
  Crea una funzione chiamata "tree" che riceve un numero come parametro e costruisce un 
  albero di "*" (asterischi) dell'altezza fornita.

  Esempio:
  tree(3)

    *
   ***
  *****

*/

/* ESERCIZIO 29
  Crea una funzione chiamata "isItPrime" che riceve un numero come parametro e ritorna 
  true se il numero fornito è un numero primo.
*/

/* Questo array viene usato per gli esercizi. Non modificarlo. */
