import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";
import { BankAccount } from "./BankAccount";

export class CurrentAccount extends BankAccount {
  public readonly overdraftLimit: number;

  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    overdraftLimit = 5000
  ) {
    super(owner, initialBalance, pin);
    if (!Number.isFinite(overdraftLimit) || overdraftLimit < 0) {
      throw new InvalidAmountError(
        overdraftLimit,
        "Overdraft limit cannot be negative"
      );
    }
    this.overdraftLimit = overdraftLimit;
  }

  public override withdraw(amount: number, pin: string): void {
    this.validateWithdrawal(amount, pin);
    const available = this.balance + this.overdraftLimit;
    if (amount > available) {
      throw new InsufficientFundsError(amount, available);
    }
    this.balance -= amount;
    this.log(
      `Withdrew ${amount.toLocaleString("en-US")} EGP (overdraft limit ${this.overdraftLimit.toLocaleString("en-US")}) -> balance ${this.balance.toLocaleString("en-US")} EGP`
    );
  }
}
