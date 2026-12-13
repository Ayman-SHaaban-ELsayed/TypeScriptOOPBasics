import type { LibraryItem } from "../interfaces/LibraryItem";
import { Book } from "./Book";
import { Member } from "./Member";

export class Library {
  private books: Book[] = [];
  private items: LibraryItem[] = [];
  private members: Member[] = [];

  public addItem(item: LibraryItem): void {
    if (this.items.some((existing) => existing.id === item.id)) {
      throw new Error(`Item with ID #${item.id} is already registered in the library`);
    }
    this.items.push(item);
    if (item instanceof Book) {
      this.books.push(item);
    }
  }

  public addBook(book: Book): void {
    this.addItem(book);
  }

  public addMember(member: Member): void {
    if (this.members.some((existing) => existing.memberId === member.memberId)) {
      throw new Error(`Member with ID #${member.memberId} is already registered`);
    }
    this.members.push(member);
  }

  public borrowBook(memberId: number, bookId: number): void {
    const member = this.findMemberOrThrow(memberId);
    const book = this.findBookOrThrow(bookId);
    member.borrow(book);
  }

  public returnBook(memberId: number, bookId: number): void {
    const member = this.findMemberOrThrow(memberId);
    this.findBookOrThrow(bookId);
    member.returnBook(bookId);
  }

  public listAvailable(): Book[] {
    return this.books.filter((book) => book.isAvailable);
  }

  public listCatalog(): readonly LibraryItem[] {
    return [...this.items];
  }

  private findMemberOrThrow(memberId: number): Member {
    const member = this.members.find((m) => m.memberId === memberId);
    if (!member) {
      throw new Error(`Member #${memberId} not found`);
    }
    return member;
  }

  private findBookOrThrow(bookId: number): Book {
    const book = this.books.find((b) => b.id === bookId);
    if (!book) {
      throw new Error(`Book #${bookId} not found`);
    }
    return book;
  }
}
