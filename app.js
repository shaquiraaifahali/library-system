const STORAGE_KEY = "library_system_books_v1";
const NEXT_ID_KEY = "library_system_next_id_v1";

const DEFAULT_BOOKS = [
  {
    id: 1,
    title: "Introduction to PHP",
    author: "Alex Santos",
    category: "Technology",
    copies: 3,
  },
  {
    id: 2,
    title: "Noli Me Tangere",
    author: "Jose Rizal",
    category: "Literature",
    copies: 5,
  },
  {
    id: 3,
    title: "Discrete Mathematics Essentials",
    author: "Mina Cruz",
    category: "Mathematics",
    copies: 0,
  },
];

function resetBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BOOKS));
  localStorage.setItem(NEXT_ID_KEY, "4");
}

function getBooks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    resetBooks();
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function getNextId() {
  const current = parseInt(localStorage.getItem(NEXT_ID_KEY) || "4", 10);
  const next = Number.isNaN(current) ? 4 : current;
  localStorage.setItem(NEXT_ID_KEY, String(next + 1));
  return next;
}

function getBookById(id) {
  if (!Number.isInteger(id) || id < 1) return null;
  return getBooks().find((b) => b.id === id) || null;
}

function getQueryId() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("id");
  if (!raw || !/^\d+$/.test(raw)) return null;
  const id = parseInt(raw, 10);
  return id >= 1 ? id : null;
}

function validateBook(values) {
  const errors = [];

  if (values.title === "") {
    errors.push("Title is required.");
  } else if (values.title.length > 150) {
    errors.push("Title must be 150 characters or fewer.");
  }

  if (values.author === "") {
    errors.push("Author is required.");
  } else if (values.author.length > 100) {
    errors.push("Author must be 100 characters or fewer.");
  }

  if (values.category === "") {
    errors.push("Category is required.");
  } else if (values.category.length > 50) {
    errors.push("Category must be 50 characters or fewer.");
  }

  if (values.copies === "") {
    errors.push("Copies is required.");
  } else if (!/^\d+$/.test(values.copies)) {
    errors.push("Copies must be a whole number greater than or equal to 0.");
  }

  return errors;
}

function renderErrors(container, errors) {
  container.innerHTML = "";
  if (errors.length === 0) {
    container.hidden = true;
    return;
  }
  errors.forEach((msg) => {
    const li = document.createElement("li");
    li.textContent = msg;
    container.appendChild(li);
  });
  container.hidden = false;
}
