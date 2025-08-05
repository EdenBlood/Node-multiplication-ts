import * as fs from "node:fs";
import { getYargs } from "../config/plugin/yargs.plugin";

interface Argvs {
  b: number;
  l?: number;
  s?: boolean;
}

export function createTable() {
  const { l: limit, b: base, s: showTable }: Argvs = getYargs();

  if (!base) throw "Error: Base is required";

  const LIMIT: Argvs["l"] = limit;
  const BASE: Argvs["b"] = base;
  const OUTPUT_HEADER: string = `
===============================
          Tabla del ${BASE}
===============================\n
`;

  let OUTPUT_MESSAGE: string = "";

  for (let i: number = 1; i <= LIMIT; i++) {
    OUTPUT_MESSAGE += `${BASE} x ${i} = ${BASE * i}\n`;
  }

  const CONTENT: string = OUTPUT_HEADER + OUTPUT_MESSAGE;

  const OUTPUT_PATH: string = "tables";

  //creamos la carpeta contenedora - recursive significa:
  fs.mkdirSync(OUTPUT_PATH, { recursive: true });

  //escribimos el archivo
  fs.writeFileSync(`${OUTPUT_PATH}/tabla-${BASE}.txt`, CONTENT);

  if (showTable) console.log(CONTENT);
}
