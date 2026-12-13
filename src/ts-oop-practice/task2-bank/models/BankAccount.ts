import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";
import { InvalidPinError } from "../errors/InvalidPinError";
import { ROLLBACK_TOKEN } from "./internalTokens";

export class BankAccount {
  private static nextAccountId = 1001;

  public readonly accountNumber: string;
  protected balance: number;
  public owner: string;
  #pin: string;
  private transactions: string[] = [];

  constructor(owner: string, initialBalance: number, pin: string) {
    if (!Number.isFinite(initialBalance) || initialBalance < 0) {
      throw new InvalidAmountError(
        initialBalance,
        "Initial balance cannot be negative"
      );
    }
    this.owner = owner;
    this.balance = initialBalance;
    this.#pin = pin;
    this.accountNumber = `EG-${BankAccount.nextAccountId++}`;
    this.log(`Account opened with ${initialBalance.toLocaleString("en-US")} EGP`);
  }

  public verifyPin(pin: string): boolean {
    return this.#pin === pin;
  }

  public get history(): readonly string[] {
    return [...this.transactions];
  }

  public getBalance(): number {
    return this.balance;
  }

  public deposit(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new InvalidAmountError(amount);
    }
    this.balance += amount;
    this.log(
      `Deposited ${amount.toLocaleString("en-US")} EGP -> balance ${this.balance.toLocaleString("en-US")} EGP`
    );
  }

  public withdraw(amount: number, pin: string): void {
    this.validateWithdrawal(amount, pin);
    if (amount > this.balance) {
      throw new InsufficientFundsError(amount, this.balance);
    }
    this.balance -= amount;
    this.log(
      `Withdrew ${amount.toLocaleString("en-US")} EGP -> balance ${this.balance.toLocaleString("en-US")} EGP`
    );
  }

  public [ROLLBACK_TOKEN](amount: number, reason: string): void {
    this.balance += amount;
    this.log(
      `Rollback +${amount.toLocaleString("en-US")} EGP (${reason}) -> balance ${this.balance.toLocaleString("en-US")} EGP`
    );
  }

  protected validateWithdrawal(amount: number, pin: string): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new InvalidAmountError(amount);
    }
    if (!this.verifyPin(pin)) {
      throw new InvalidPinError(this.accountNumber);
    }
  }

  protected log(message: string): void {
    this.transactions.push(`[${this.accountNumber}] ${message}`);
  }
}
