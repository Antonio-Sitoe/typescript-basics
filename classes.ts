class Endereco {
  rua: string;

  constructor(rua: string) {
    this.rua = rua;
  }

  buscarNumero() {
    return 123;
  }
}

const people: Endereco = {
  rua: "Rua A",
  buscarNumero() {
    console.log("Buscando número...");
    return 456;
  },
};

console.log(people.buscarNumero());
