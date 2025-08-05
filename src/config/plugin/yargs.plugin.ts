import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const getYargs = () =>
  yargs(hideBin(process.argv))
    .option("b", {
      //Nombre resumido -b
      alias: "base", //Nombre completo --base
      type: "number", //Valor que se espera
      demandOption: true, //Requerido
      describe: "Mundiplcation table Base", //descripción para el usuario
    })
    .option("l", {
      alias: "limit",
      type: "number",
      default: 10, // Valor por defecto si no se pasa el argumento
      describe: "Limit of the multiplication table",
    })
    .option("s", {
      // Como es un valor booleando
      alias: "show", // cuando le colocas en
      type: "boolean", // consola, con solo colocar
      default: false, // '-s' ya se vuelve true
      describe: "Show multiplication table",
    })
    .option("n", {
      alias: "name",
      type: "string",
      describe: "File name",
    })
    .option("d", {
      alias: "destination",
      type: "string",
      describe: "File destination",
    })
    .check((argv, options) => {
      if (argv.b < 1) throw "Error: Base must be a greather than 0";
      if (argv.l < 1) throw "Error: Limit must be a greather than 0";
      // if (typeof argv.b !== "number") throw "Error: Base must be a number";
      // if (typeof argv.l !== "number") throw "Error: Limit must be a number";
      return true;
    })
    .parseSync();

export { getYargs };
