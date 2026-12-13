import type { Entity } from "../interfaces/Entity";

export class Repository<T extends Entity> {
  private items: T[] = [];

  public add(item: T): void {
    if (this.items.some((existing) => existing.id === item.id)) {
      throw new Error(`Entity with id ${item.id} already exists in repository`);
    }
    this.items.push(item);
  }

  public remove(id: number): boolean {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }
    this.items.splice(index, 1);
    return true;
  }

  public getAll(): T[] {
    return [...this.items];
  }

  public filter(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  public find(id: number): T | undefined;
  public find(predicate: (item: T) => boolean): T | undefined;
  public find(idOrPredicate: number | ((item: T) => boolean)): T | undefined {
    if (typeof idOrPredicate === "number") {
      return this.items.find((item) => item.id === idOrPredicate);
    }
    return this.items.find(idOrPredicate);
  }
}
