import type { LibraryItem } from "../interfaces/LibraryItem";

export class Book implements LibraryItem {
  private static nextId = 1;
  private static totalBooks = 0;
  private static readonly MIN_PUBLICATION_YEAR = 1450;

  public readonly id: number;
  private _isBorrowed = false;

  constructor(
    public title: string,
    public author: string,
    private _year: number,
    public isbn?: string
  ) {
    this.year = _year;
    this.id = Book.nextId++;
    Book.totalBooks++;
  }

  public get year(): number {
    return this._year;
  }

  public set year(value: number) {
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(value) || value < Book.MIN_PUBLICATION_YEAR || value > currentYear) {
      throw new Error(
        `Invalid publication year "${value}": must be an integer between ${Book.MIN_PUBLICATION_YEAR} and ${currentYear}`
      );
    }
    this._year = value;
  }

  public get isAvailable(): boolean {
    return !this._isBorrowed;
  }

  public markBorrowed(): void {
    if (this._isBorrowed) {
      throw new Error(`Book "${this.title}" (#${this.id}) is already borrowed`);
    }
    this._isBorrowed = true;
  }

  public markReturned(): void {
    if (!this._isBorrowed) {
      throw new Error(`Book "${this.title}" (#${this.id}) is not currently borrowed`);
    }
    this._isBorrowed = false;
  }

  public describe(): string {
    const status = this.isAvailable ? "available" : "borrowed";
    const isbnSuffix = this.isbn ? ` [ISBN: ${this.isbn}]` : "";
    return `#${this.id} ${this.title} by ${this.author} (${this._year})${isbnSuffix} - ${status}`;
  }

  public static getTotalBooks(): number {
    return Book.totalBooks;
  }
}
