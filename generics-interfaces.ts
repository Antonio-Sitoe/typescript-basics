interface IPerson<T> {
  name: string;
  age: number;
  talk(isAbleToTalk: T): void;
}

const person: IPerson<boolean> = {
  name: "John Doe",
  age: 30,
  talk(isAbleToTalk) {
    console.log(`Can ${this.name} talk? ${isAbleToTalk ? "Yes" : "No"}`);
  },
};
