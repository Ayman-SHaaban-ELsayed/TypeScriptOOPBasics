import { InvalidAmountError } from "../errors/InvalidAmountError";
import { WithdrawalLimitError } from "../errors/WithdrawalLimitError";
import { BankAccount } from "./BankAccount";
import { ROLLBACK_TOKEN } from "./internalTokens";

export class SavingsAccount extends BankAccount {
  public static readonly MAX_MONTHLY_WITHDRAWALS = 3;

  private readonly interestRate: number;
  private monthlyWithdrawals = 0;

  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    interestRate: number
  ) {
    super(owner, initialBalance, pin);
    if (!Number.isFinite(interestRate) || interestRate < 0) {
      throw new InvalidAmountError(
        interestRate,
        "Interest rate cannot be negative"
      );
    }
    this.interestRate = interestRate;
  }

  public addMonthlyInterest(): number {
    const interest = (this.balance * this.interestRate) / 12;
    this.balance += interest;
    this.log(
      `Monthly interest added: ${interest.toLocaleString("en-US")} EGP -> balance ${this.balance.toLocaleString("en-US")} EGP`
    );
    return interest;
  }

  public override withdraw(amount: number, pin: string): void {
    if (this.monthlyWithdrawals >= SavingsAccount.MAX_MONTHLY_WITHDRAWALS) {
      throw new WithdrawalLimitError(
        this.accountNumber,
        SavingsAccount.MAX_MONTHLY_WITHDRAWALS
      );
    }
    super.withdraw(amount, pin);
    this.monthlyWithdrawals++;
  }

  public override [ROLLBACK_TOKEN](amount: number, reason: string): void {
    super[ROLLBACK_TOKEN](amount, reason);
    if (this.monthlyWithdrawals > 0) {
      this.monthlyWithdrawals--;
    }
  }
}
