import {Book} from "./Book";

export class Member {
    public static readonly MAX_BOOKS = 3;

    private borrowed: Book[] = [];

    constructor(
        public readonly memberId: number,
        public name: string
    ) {
    }

    public get borrowedCount(): number {
        return this.borrowed.length;
    }

    public borrow(book: Book): void {
        if (this.borrowedCount >= Member.MAX_BOOKS) {
            throw new Error(
                `${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`
            );
        }
        if (this.borrowed.some((existing) => existing.id === book.id)) {
            throw new Error(`${this.name} has already borrowed "${book.title}"`);
        }
        book.markBorrowed();
        this.borrowed.push(book);
    }

    public returnBook(bookId: number): void {
        const index = this.borrowed.findIndex((book) => book.id === bookId);
        if (index === -1) {
            throw new Error(
                `${this.name} does not currently have book #${bookId} borrowed`
            );
        }
        const book = this.borrowed[index];
        book.markReturned();
        this.borrowed.splice(index, 1);
    }
}
