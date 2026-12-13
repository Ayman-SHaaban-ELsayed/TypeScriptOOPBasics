import { Book } from "./models/Book";
import { DVD } from "./models/DVD";
import { Library } from "./models/Library";
import { Member } from "./models/Member";

const library = new Library();

// 1. Register 4 books + 1 bonus DVD (stored polymorphically via LibraryItem)
const cleanCode = new Book("Clean Code", "Robert Martin", 2008);
const pragmaticProgrammer = new Book("The Pragmatic Programmer", "Andrew Hunt", 1999);
const designPatterns = new Book("Design Patterns", "Erich Gamma", 1994);
const refactoring = new Book(
  "Refactoring",
  "Martin Fowler",
  2018,
  "978-0134757599"
);
const inceptionDvd = new DVD("Inception", "Christopher Nolan", 148);

library.addBook(cleanCode);
library.addBook(pragmaticProgrammer);
library.addBook(designPatterns);
library.addBook(refactoring);
library.addItem(inceptionDvd);

// 2. Register 2 members
const ahmed = new Member(1, "Ahmed");
const salma = new Member(2, "Salma");
library.addMember(ahmed);
library.addMember(salma);

console.log("=== Task 1: Library Management System ===");
console.log(cleanCode.describe());

// 3. Perform 3 borrows for Ahmed
for (const book of [cleanCode, pragmaticProgrammer, designPatterns]) {
  library.borrowBook(ahmed.memberId, book.id);
  console.log(`${ahmed.name} borrowed "${book.title}"`);
}

// 4. Attempting a 4th borrow hits Member.MAX_BOOKS (3)
try {
  library.borrowBook(ahmed.memberId, refactoring.id);
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log(`Error: ${error.message}`);
  }
}

// 5. Perform 1 return for Ahmed
library.returnBook(ahmed.memberId, pragmaticProgrammer.id);
console.log(`${ahmed.name} returned "${pragmaticProgrammer.title}"`);

// 6. Demonstrate invalid publication year rejected through setter in constructor
try {
  new Book("Future Handbook", "Unknown", new Date().getFullYear() + 5);
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log(`Validation Error: ${error.message}`);
  }
}

console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);

// Bonus: Library stores both Book and DVD through the LibraryItem interface
console.log("");
console.log("Library Catalog (Books + DVDs via LibraryItem):");
for (const item of library.listCatalog()) {
  console.log(`  - ${item.describe()}`);
}
