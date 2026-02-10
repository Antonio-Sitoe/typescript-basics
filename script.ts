const nome: {
  name: string;
  idade: number;
} = {
  name: "John Doe",
  idade: 30,
};
console.log("Hello, World!");

console.log(nome);

const obj: {
  [key: string]: string;
} = {
  name: "value1",
};

console.log(typeof obj);

export default obj;
