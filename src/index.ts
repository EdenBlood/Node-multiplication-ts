import { ServerApp } from "./presentation/server-app";
import { getYargs } from "./config/plugin/yargs.plugin";

(async () => {
  await main();
})();

async function main() {
  const {
    b: base,
    l: limit,
    s: showTable,
    n: fileName,
    d: fileDestination,
  } = getYargs();

  ServerApp.run({ base, limit, showTable, fileName, fileDestination });
}
