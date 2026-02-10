class Armazenador<T> {
  private dados: T[] = [];

  salvarObj(obj: T): void {
    this.dados.push(obj);
  }

  deletarObj(index: number): void {
    if (index >= 0 && index < this.dados.length) {
      this.dados.splice(index, 1);
    }
  }

  substituirObj(index: number, obj: T): void {
    if (index >= 0 && index < this.dados.length) {
      this.dados[index] = obj;
    }
  }

  obterDados(): T[] {
    return this.dados;
  }
}

type Person = {
  name: string;
  age: number;
};

const armazenador: Armazenador<Person> = new Armazenador<Person>();

armazenador.salvarObj({ name: "Alice", age: 25 });
armazenador.salvarObj({ name: "Bob", age: 30 });

console.log("Armazenador inicializado:", armazenador.obterDados());
