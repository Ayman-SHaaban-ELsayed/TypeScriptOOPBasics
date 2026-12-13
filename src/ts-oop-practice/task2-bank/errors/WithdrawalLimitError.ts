export class WithdrawalLimitError extends Error {
  constructor(accountNumber: string, maxWithdrawals: number) {
    super(
      `Account ${accountNumber} reached the monthly limit of ${maxWithdrawals} withdrawals`
    );
    this.name = "WithdrawalLimitError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
