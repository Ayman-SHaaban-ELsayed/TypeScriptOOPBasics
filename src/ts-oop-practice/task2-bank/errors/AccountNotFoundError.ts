export class AccountNotFoundError extends Error {
  constructor(public readonly accountNumber: string) {
    super(`Account ${accountNumber} was not found`);
    this.name = "AccountNotFoundError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
