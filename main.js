document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const toggleButton = document.querySelector(".toggle-mode");
    const modeIcon = toggleButton.querySelector("i");

    toggleButton.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        const isDarkMode = body.classList.contains("dark-mode");
        modeIcon.className = isDarkMode ? "ri-sun-line" : "ri-moon-line";
    });
});

const RENDER_EVENT = "render-book";
const SAVED_EVENT = "saved-book";
const MOVED_EVENT = "moved-book";
const DELETED_EVENT = "deleted-book";
const STORAGE_KEY = "BOOKSHELF_APP";
const books = [];

const isStorageExist = () => {
    if (typeof Storage === undefined) {
        alert("Browser kamu tidak mendukung web storage");
        return false;
    }
    return true;
};

document.addEventListener(RENDER_EVENT, () => {
    const unfinishedBook = document.getElementById("incompleteBookList");
    unfinishedBook.innerHTML = "";

    const finishedBook = document.getElementById("completeBookList");
    finishedBook.innerHTML = "";

    for (const bookItem of books) {
        const bookElement = makeBookElement(bookItem);
        if (!bookItem.isComplete) {
            unfinishedBook.append(bookElement);
        } else {
            finishedBook.append(bookElement);
        }
    }
});

document.addEventListener(SAVED_EVENT, () => {
    const alertElement = document.createElement("div");
    alertElement.classList.add("alert");
    alertElement.innerText = "Buku Berhasil Disimpan!";
    document.body.insertBefore(alertElement, document.body.children[0]);

    setTimeout(() => alertElement.remove(), 2000);
});

document.addEventListener(MOVED_EVENT, () => {
    const alertElement = document.createElement("div");
    alertElement.classList.add("alert");
    alertElement.innerText = "Buku Berhasil Dipindahkan!";
    document.body.insertBefore(alertElement, document.body.children[0]);

    setTimeout(() => alertElement.remove(), 2000);
});

document.addEventListener(DELETED_EVENT, () => {
    const alertElement = document.createElement("div");
    alertElement.classList.add("alert");
    alertElement.innerText = "Buku Berhasil Dihapus!";
    document.body.insertBefore(alertElement, document.body.children[0]);

    setTimeout(() => alertElement.remove(), 2000);
});

const loadDataFromStorage = () => {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (data !== null) {
        for (const item of data) {
            books.push(item);
        }
    }
    document.dispatchEvent(new Event(RENDER_EVENT));
};

const saveData = () => {
    if (isStorageExist()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        document.dispatchEvent(new Event(SAVED_EVENT));
    }
};

const moveData = () => {
    if (isStorageExist()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        document.dispatchEvent(new Event(MOVED_EVENT));
    }
};

const deleteData = () => {
    if (isStorageExist()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        document.dispatchEvent(new Event(DELETED_EVENT));
    }
};

const addBook = () => {
    const bookTitle = document.getElementById("judul");
    bookTitle.setAttribute("data-testid", "bookItemTitle");
    const bookAuthor = document.getElementById("penulis");
    bookAuthor.setAttribute("data-testid", "bookItemAuthor");
    const bookYear = document.getElementById("tahun");
    bookYear.setAttribute("data-testid", "bookItemYear");
    const bookHasFinished = document.getElementById("book-status");

    books.push({
        id: +new Date(),
        title: bookTitle.value,
        author: bookAuthor.value,
        year: Number(bookYear.value),
        isComplete: bookHasFinished.checked,
    });

    bookTitle.value = "";
    bookAuthor.value = "";
    bookYear.value = "";
    bookHasFinished.checked = false;

    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData();
};

const makeBookElement = (bookObject) => {
    const titleElement = document.createElement("p");
    titleElement.classList.add("item-title");
    titleElement.innerHTML = `${bookObject.title} <span>(${bookObject.year})</span>`;

    const authorElement = document.createElement("p");
    authorElement.classList.add("item-writer");
    authorElement.innerText = bookObject.author;

    const descContainer = document.createElement("div");
    descContainer.classList.add("item-desc");
    descContainer.append(titleElement, authorElement);

    const actionContainer = document.createElement("div");
    actionContainer.classList.add("item-action");

    const container = document.createElement("div");
    container.classList.add("item");
    container.append(descContainer);
    container.setAttribute("id", `book-${bookObject.id}`);

    if (bookObject.isComplete) {
        const returnBtn = document.createElement("button");
        returnBtn.classList.add("return-btn");
        returnBtn.innerHTML = `<i class='ri-arrow-go-back-line'></i>`;
        returnBtn.addEventListener("click", () => returnBookFromFinished(bookObject.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("del-btn");
        deleteBtn.innerHTML = `<i class='ri-delete-bin-line'></i>`;
        deleteBtn.addEventListener("click", () => deleteBook(bookObject.id));

        actionContainer.append(returnBtn, deleteBtn);
    } else {
        const finishBtn = document.createElement("button");
        finishBtn.classList.add("finish-btn");
        finishBtn.innerHTML = `<i class='ri-check-line'></i>`;
        finishBtn.addEventListener("click", () => addBookToFinished(bookObject.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("del-btn");
        deleteBtn.innerHTML = `<i class='ri-delete-bin-line'></i>`;
        deleteBtn.addEventListener("click", () => deleteBook(bookObject.id));

        actionContainer.append(finishBtn, deleteBtn);
    }

    container.append(actionContainer);
    return container;
};

const addBookToFinished = (bookId) => {
    const bookTarget = findBook(bookId);
    if (bookTarget === null) return;

    bookTarget.isComplete = true;
    document.dispatchEvent(new Event(RENDER_EVENT));
    moveData();
};

const returnBookFromFinished = (bookId) => {
    const bookTarget = findBook(bookId);
    if (bookTarget === null) return;

    bookTarget.isComplete = false;
    document.dispatchEvent(new Event(RENDER_EVENT));
    moveData();
};

const deleteBook = (bookId) => {
    const bookIndex = findBookIndex(bookId);
    if (bookIndex === -1) return;

    books.splice(bookIndex, 1);
    document.dispatchEvent(new Event(RENDER_EVENT));
    deleteData();
};

const findBook = (bookId) => books.find(book => book.id === bookId);

const findBookIndex = (bookId) => books.findIndex(book => book.id === bookId);

document.addEventListener("DOMContentLoaded", () => {
    if (isStorageExist()) {
        loadDataFromStorage();
    }

    document.getElementById("input-data-buku").addEventListener("submit", (event) => {
        event.preventDefault();
        addBook();
    });

    document.getElementById("search-bar").addEventListener("submit", (event) => {
        event.preventDefault();
        searchBook();
    });

    document.querySelector(".reset-btn").addEventListener("click", () => {
        document.getElementById("search-input").value = "";
        searchBook();
    });
});

const searchBook = () => {
    const searchInput = document.getElementById("search-input").value.toLowerCase();
    const bookItems = document.getElementsByClassName("item");

    for (let item of bookItems) {
        const itemTitle = item.querySelector(".item-title").textContent.toLowerCase();
        item.classList.toggle("hidden", !itemTitle.includes(searchInput));
    }
};

document.querySelectorAll('input[type="number"]').forEach(input =>
    input.addEventListener("keydown", event => {
        if (["e", "E", "+", "-"].includes(event.key)) event.preventDefault();
    })
);

