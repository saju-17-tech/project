const background = document.querySelector(".background");
const popup = document.querySelector(".popup");
const cancel = document.querySelector(".cancel");
const title = document.querySelector(".title");
const author = document.querySelector(".author");
const details = document.querySelector(".details");

function createclick() {
    background.style.display = "block";
    popup.style.display = "block";
}

function cancelpopup() {
    background.style.display = "none";
    popup.style.display = "none";
    title.value = "";
    author.value = "";
    details.value = "";
}

function deleteBook(button) {
    button.closest(".book-container").remove();
}

function saveData() {
    const bookTitle = title.value.trim();
    const bookAuthor = author.value.trim();
    const bookDetails = details.value.trim();
    const booksection = document.querySelector(".list");

    if (!bookTitle || !bookAuthor || !bookDetails) {
        return;
    }

    const newBook = document.createElement("div");
    newBook.className = "book-container";

    newBook.innerHTML = `
        <h1>${bookTitle}</h1>
        <h2>${bookAuthor}</h2>
        <p>${bookDetails}</p>
        <button class="delete-btn" onclick="deleteBook(this)">DELETE</button>
    `;

    booksection.appendChild(newBook);
    cancelpopup();
}

