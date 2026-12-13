export class InvalidPinError extends Error {
  constructor(accountNumber: string) {
    super(`Invalid PIN provided for account ${accountNumber}`);
    this.name = "InvalidPinError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
