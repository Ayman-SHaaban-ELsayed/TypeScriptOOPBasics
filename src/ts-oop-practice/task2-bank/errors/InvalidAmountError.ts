export class InvalidAmountError extends Error {
  constructor(public readonly amount: number, reason = "Amount must be greater than zero") {
    super(`${reason} (received: ${amount})`);
    this.name = "InvalidAmountError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
