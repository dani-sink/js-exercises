import { Book } from "./bookPrototype.js";

describe("Book", () => {
  test("stores title, author, pages and read on the instance", () => {
    const book = new Book("The Hobbit", "J.R.R. Tolkien", 295, false);
    expect(book.title).toBe("The Hobbit");
    expect(book.author).toBe("J.R.R. Tolkien");
    expect(book.pages).toBe(295);
    expect(book.read).toBe(false);
  });

  test.skip("info() describes an unread book", () => {
    const book = new Book("The Hobbit", "J.R.R. Tolkien", 295, false);
    expect(book.info()).toBe(
      "The Hobbit by J.R.R. Tolkien, 295 pages, not read yet",
    );
  });

  test.skip("info() describes a read book", () => {
    const book = new Book("Dune", "Frank Herbert", 412, true);
    expect(book.info()).toBe("Dune by Frank Herbert, 412 pages, already read");
  });

  test.skip("info lives on Book.prototype, not on each book", () => {
    const book = new Book("Dune", "Frank Herbert", 412, true);
    expect(typeof Book.prototype.info).toBe("function");
    expect(Object.hasOwn(book, "info")).toBe(false);
  });

  test.skip("every book shares the same info function", () => {
    const a = new Book("Dune", "Frank Herbert", 412, true);
    const b = new Book("Emma", "Jane Austen", 474, false);
    expect(a.info).toBe(b.info);
  });

  test.skip("info() reflects later changes to the book", () => {
    const book = new Book("Emma", "Jane Austen", 474, false);
    book.read = true;
    expect(book.info()).toBe("Emma by Jane Austen, 474 pages, already read");
  });
});
