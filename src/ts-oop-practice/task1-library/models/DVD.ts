import type { LibraryItem } from "../interfaces/LibraryItem";

export class DVD implements LibraryItem {
  private static nextId = 101;

  public readonly id: number;

  constructor(
    public title: string,
    public director: string,
    private _durationMinutes: number
  ) {
    this.durationMinutes = _durationMinutes;
    this.id = DVD.nextId++;
  }

  public get durationMinutes(): number {
    return this._durationMinutes;
  }

  public set durationMinutes(value: number) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(
        `Invalid DVD duration "${value}": must be a positive number of minutes`
      );
    }
    this._durationMinutes = value;
  }

  public describe(): string {
    return `#${this.id} [DVD] ${this.title} dir. ${this.director} (${this._durationMinutes} min)`;
  }
}
