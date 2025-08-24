class Book {
  private id: number;
  private title: string;
  private author: string;

  constructor(id: number, title: string, author: string) {
    this.id = id;
    this.title = title;
    this.author = author;
  }

  public getId(): number {
    return this.id;
  }
  public getTitle(): string {
    return this.title;
  }
  public getAuthor(): string {
    return this.author;
  }

  public updateInfo(updates: { title?: string; author?: string }): void {
    if (updates.title !== undefined) this.title = updates.title;
    if (updates.author !== undefined) this.author = updates.author;
  }

  public toString(): string {
    return `${this.id} | ${this.title} - ${this.author}`;
  }
}

class Library {
  private books: Book[] = [];

  public addBook(book: Book): boolean {
    if (this.books.some((b) => b.getId() === book.getId())) {
      console.log(`Không thể thêm: đã tồn tại sách với id = ${book.getId()}`);
      return false;
    }
    this.books.push(book);
    return true;
  }

  // lấy danh sách (trả bản sao để tránh sửa trực tiếp)
  public getBooks(): ReadonlyArray<Book> {
    return [...this.books];
  }

  // in danh sách theo định dạng dễ đọc
  public printBooks(): void {
    if (this.books.length === 0) {
      console.log("Thư viện chưa có sách.");
      return;
    }
    this.books.forEach((b, i) => {
      console.log(`${i + 1}. ${b.toString()}`);
    });
  }

  // sửa sách theo id (trả true nếu sửa thành công)
  public editBookById(
    id: number,
    updates: { title?: string; author?: string }
  ): boolean {
    const book = this.books.find((b) => b.getId() === id);
    if (!book) {
      console.log(`Không tìm thấy sách với id = ${id}`);
      return false;
    }
    book.updateInfo(updates);
    return true;
  }
}

const book1 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald");
const book2 = new Book(2, "To Kill a Mockingbird", "Harper Lee");
const book3 = new Book(3, "1984", "George Orwell");

const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log("== Trước khi sửa ==");
library.printBooks();

const ok = library.editBookById(2, {
  title: "balls",
  author: "Harper Lee (Edited)",
});
console.log("\nSửa sách id=2:", ok ? "Thành công" : "Không tìm thấy");

console.log("\n== Sau khi sửa ==");
library.printBooks();
