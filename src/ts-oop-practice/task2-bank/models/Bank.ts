import { AccountNotFoundError } from "../errors/AccountNotFoundError";
import { BankAccount } from "./BankAccount";
import { ROLLBACK_TOKEN } from "./internalTokens";

export class Bank {
  private readonly accounts: Map<string, BankAccount> = new Map();

  public openAccount(account: BankAccount): void {
    this.accounts.set(account.accountNumber, account);
  }

  public transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    if (fromNo === toNo) {
      throw new Error(`Cannot transfer to the same account (${fromNo})`);
    }

    const fromAccount = this.accounts.get(fromNo);
    if (!fromAccount) {
      throw new AccountNotFoundError(fromNo);
    }

    const toAccount = this.accounts.get(toNo);
    if (!toAccount) {
      throw new AccountNotFoundError(toNo);
    }

    // Step 1: Withdraw from source account
    fromAccount.withdraw(amount, pin);

    // Step 2 (Bonus — Atomic transfer): If deposit fails, roll back withdrawal
    try {
      toAccount.deposit(amount);
    } catch (error: unknown) {
      fromAccount[ROLLBACK_TOKEN](amount, `Transfer to ${toNo} failed`);
      throw error;
    }
  }

  public getTotalDeposits(): number {
    let total = 0;
    for (const account of this.accounts.values()) {
      const balance = account.getBalance();
      if (balance > 0) {
        total += balance;
      }
    }
    return total;
  }
}
