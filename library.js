/*
 * Практичне завдання 2. Менеджер Бібліотеки Книг
 * Варіант 1
 * Чистий JavaScript, уся робота в консолі (console.log). DOM і зовнішні бібліотеки не використовуються.
 */

// ---------- Початковий масив бібліотеки ----------
// Кожна книга — об'єкт з ключами: title (рядок), author (рядок),
// year (число), genre (рядок), available (булеве значення).
let library = [
  { title: "1984", author: "Джордж Орвелл", year: 1949, genre: "Дистопія", available: true },
  { title: "Гаррі Поттер і філософський камінь", author: "Дж. К. Ролінг", year: 1997, genre: "Фентезі", available: false },
  { title: "Володар перснів", author: "Дж. Р. Р. Толкін", year: 1954, genre: "Фентезі", available: true },
  { title: "Код да Вінчі", author: "Ден Браун", year: 2003, genre: "Детектив", available: true },
  { title: "Маленький принц", author: "Антуан де Сент-Екзюпері", year: 1943, genre: "Філософія", available: false }
];

// Допоміжна функція: текст статусу замість сирого true/false.
const statusText = (available) => (available ? "Доступна" : "Видана");

// ---------- 1. Додавання нової книги (звичайна функція) ----------
function addBook(library, newBook) {
  library.push(newBook);
  console.log(`Книга "${newBook.title}" додана до бібліотеки.`);
  return library;
}

// ---------- 2. Видалення книги за назвою (стрілкова функція) ----------
const removeBook = (library, title) => {
  const index = library.findIndex((book) => book.title === title);

  // Обробка помилки: книги з такою назвою в масиві немає.
  if (index === -1) {
    console.log("Книга не знайдена.");
    return false;
  }

  library.splice(index, 1);
  console.log(`Книга "${title}" видалена.`);
  return true;
};

// ---------- 3. Пошук книг за автором (стрілкова функція) ----------
const findBooksByAuthor = (library, author) => {
  const found = library.filter((book) => book.author === author);

  if (found.length === 0) {
    console.log(`Книг автора "${author}" не знайдено.`);
    return [];
  }

  console.log(`Книги автора "${author}":`);
  found.forEach((book) => {
    console.log(`- ${book.title} (${book.year}, ${book.genre}, ${statusText(book.available)})`);
  });
  return found;
};

// ---------- 4. Загальна кількість книг (стрілкова функція) ----------
const getTotalBooks = (library) => {
  const total = library.length;
  console.log(`Загальна кількість книг: ${total}`);
  return total;
};

// ---------- 5. Зміна статусу книги (звичайна функція) ----------
function toggleAvailability(library, title) {
  const book = library.find((item) => item.title === title);

  if (!book) {
    console.log("Книга не знайдена.");
    return null;
  }

  book.available = !book.available;
  console.log(`Статус книги "${title}" змінено на: ${statusText(book.available)}.`);
  return book;
}

// ---------- Додатково: вивід усього каталогу через map ----------
const printLibrary = (library) => {
  console.log("Каталог бібліотеки:");
  const rows = library.map(
    (book, i) => `${i + 1}. ${book.title} — ${book.author}, ${book.year}, ${book.genre} [${statusText(book.available)}]`
  );
  rows.forEach((row) => console.log(row));
};

// ---------- Головний блок: демонстрація роботи всіх функцій ----------
console.log("=== Менеджер бібліотеки книг ===\n");

console.log("--- Початковий стан ---");
printLibrary(library);

console.log("\n--- Додавання книги ---");
const newBook = { title: "Шерлок Холмс", author: "Артур Конан Дойл", year: 1887, genre: "Детектив", available: true };
addBook(library, newBook);

console.log("\n--- Пошук за автором ---");
findBooksByAuthor(library, "Дж. К. Ролінг");
findBooksByAuthor(library, "Леся Українка"); // автора немає — перевірка обробки помилки

console.log("\n--- Кількість книг ---");
getTotalBooks(library);

console.log("\n--- Зміна статусу ---");
toggleAvailability(library, "Гаррі Поттер і філософський камінь");
toggleAvailability(library, "Невідома книга"); // книги немає — перевірка обробки помилки

console.log("\n--- Видалення книги ---");
removeBook(library, "1984");
removeBook(library, "Невідома книга"); // книги немає — перевірка обробки помилки

console.log("\n--- Підсумковий стан ---");
printLibrary(library);
getTotalBooks(library);

// ---------- Асинхронна функція: імітація завантаження даних ----------
// Повертає Promise, який виконується через затримку, і очікується через await.
const loadBooksFromServer = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { title: "Кобзар", author: "Тарас Шевченко", year: 1840, genre: "Поезія", available: true },
        { title: "Тіні забутих предків", author: "Михайло Коцюбинський", year: 1911, genre: "Повість", available: true }
      ]);
    }, 500);
  });

async function syncWithServer(library) {
  console.log("\n--- Асинхронне завантаження ---");
  console.log("Завантаження книг із сервера...");
  const booksFromServer = await loadBooksFromServer();
  booksFromServer.forEach((book) => addBook(library, book));
  console.log("Синхронізацію завершено.");
  getTotalBooks(library);
}

syncWithServer(library);
