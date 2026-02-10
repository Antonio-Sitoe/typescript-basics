import fs from "./script";

type ImakeItAvailable = (
  isNotAvailable: boolean
) => (IsAvailable: boolean) => void;

const makeAvailabel: ImakeItAvailable = function makeItAvailable(
  isNotAvailable: boolean
): (IsAvailable: boolean) => void {
  const IsAvailable = !isNotAvailable;
  console.log("It is now available!");
  return (IsAvailable) => {
    console.log(`Is it available? ${IsAvailable}`);
  };
};

console.log(
  "This function is defined in functions.ts",
  makeAvailabel(true),
  fs
);
