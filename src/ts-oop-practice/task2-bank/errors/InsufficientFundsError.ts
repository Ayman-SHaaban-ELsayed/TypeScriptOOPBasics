export class InsufficientFundsError extends Error {
  constructor(
    public readonly needed: number,
    public readonly available: number
  ) {
    super(
      `needed ${needed.toLocaleString("en-US")}, available ${available.toLocaleString("en-US")}`
    );
    this.name = "InsufficientFundsError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
