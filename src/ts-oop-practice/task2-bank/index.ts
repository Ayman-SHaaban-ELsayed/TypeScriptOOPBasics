import { AccountNotFoundError } from "./errors/AccountNotFoundError";
import { InsufficientFundsError } from "./errors/InsufficientFundsError";
import { InvalidAmountError } from "./errors/InvalidAmountError";
import { InvalidPinError } from "./errors/InvalidPinError";
import { WithdrawalLimitError } from "./errors/WithdrawalLimitError";
import { Bank } from "./models/Bank";
import { CurrentAccount } from "./models/CurrentAccount";
import { SavingsAccount } from "./models/SavingsAccount";

function handleBankError(error: unknown): void {
  if (error instanceof InsufficientFundsError) {
    console.log(`InsufficientFunds: ${error.message}`);
  } else if (error instanceof InvalidAmountError) {
    console.log(`InvalidAmount: ${error.message}`);
  } else if (error instanceof InvalidPinError) {
    console.log(`InvalidPin: ${error.message}`);
  } else if (error instanceof WithdrawalLimitError) {
    console.log(`WithdrawalLimit: ${error.message}`);
  } else if (error instanceof AccountNotFoundError) {
    console.log(`AccountNotFound: ${error.message}`);
  } else if (error instanceof Error) {
    console.log(`Error: ${error.message}`);
  }
}

const bank = new Bank();

// 1. Open Sara's SavingsAccount (10,000 EGP, 12% annual interest) & Omar's CurrentAccount (2,000 EGP, overdraft 5,000)
const sara = new SavingsAccount("Sara", 10_000, "1234", 0.12);
const omar = new CurrentAccount("Omar", 2_000, "5678", 5_000);

bank.openAccount(sara);
bank.openAccount(omar);

console.log("=== Task 2: Bank Account System ===");
console.log(
  `Opened ${sara.accountNumber} for ${sara.owner} (Savings, ${sara.getBalance().toLocaleString("en-US")} EGP)`
);
console.log(
  `Opened ${omar.accountNumber} for ${omar.owner} (Current, ${omar.getBalance().toLocaleString("en-US")} EGP, overdraft ${omar.overdraftLimit.toLocaleString("en-US")})`
);

// 2. Transfer 1,500 EGP from Sara -> Omar (counts as Sara's 1st monthly withdrawal)
try {
  bank.transfer(sara.accountNumber, omar.accountNumber, 1_500, "1234");
  console.log(`Transfer 1,500 EGP ${sara.accountNumber} -> ${omar.accountNumber}: done`);
} catch (error: unknown) {
  handleBankError(error);
}

// 3. Omar withdraws 6,000 EGP (using overdraft down to -2,500 EGP)
try {
  omar.withdraw(6_000, "5678");
  console.log(
    `${omar.owner} withdrew 6,000 EGP -> balance ${omar.getBalance().toLocaleString("en-US")} EGP`
  );
} catch (error: unknown) {
  handleBankError(error);
}

// 4. Omar attempts to withdraw 4,000 EGP -> InsufficientFundsError
try {
  omar.withdraw(4_000, "5678");
} catch (error: unknown) {
  handleBankError(error);
}

// 5. Sara monthly interest added (8,500 * 0.12 / 12 = 85 EGP)
const interestAdded = sara.addMonthlyInterest();
console.log(`${sara.owner} monthly interest added: ${interestAdded.toLocaleString("en-US")} EGP`);

// 6. Exercise every remaining custom error branch with instanceof narrowing
try {
  sara.deposit(-200);
} catch (error: unknown) {
  handleBankError(error);
}

try {
  sara.withdraw(100, "0000");
} catch (error: unknown) {
  handleBankError(error);
}

// Sara's 2nd and 3rd withdrawals succeed; 4th hits WithdrawalLimitError
try {
  sara.withdraw(100, "1234");
  sara.withdraw(100, "1234");
  sara.withdraw(100, "1234");
} catch (error: unknown) {
  handleBankError(error);
}

// Transfer to non-existent account -> AccountNotFoundError
try {
  bank.transfer(sara.accountNumber, "EG-9999", 500, "1234");
} catch (error: unknown) {
  handleBankError(error);
}

console.log(`Total bank deposits: ${bank.getTotalDeposits().toLocaleString("en-US")} EGP`);
