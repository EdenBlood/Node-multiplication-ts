import CreateTable from "../domain/use-cases/create-table.use-case";
import SaveFiles from "../domain/use-cases/save-file.use-case";

interface RunOptions {
  base: number;
  limit: number;
  showTable: boolean;
  fileName: string | undefined;
  fileDestination: string | undefined;
}

export class ServerApp {
  static async run({
    base,
    limit,
    showTable,
    fileName,
    fileDestination,
  }: RunOptions) {
    console.log("Server running...");

    const table = new CreateTable().execute({ base, limit });

    const wasCreated = await new SaveFiles().execute({
      fileContent: table,
      fileName: fileName ?? `tabla-${base}-hasta-${limit}`,
      fileDestination: fileDestination ?? `outputs/table-${base}`,
    });

    if (showTable) console.log(table);

    if (wasCreated) console.log("File was created");
    else throw "Error: File was not created";
  }
}
