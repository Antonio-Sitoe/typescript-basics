type Chave<T> = keyof T;

const yale = {
  name: "Yale University",
  location: "New Haven, Connecticut",
  founded: 1701,
};

type YaleKeys = Chave<typeof yale>;

type IDynamicObject = {};
