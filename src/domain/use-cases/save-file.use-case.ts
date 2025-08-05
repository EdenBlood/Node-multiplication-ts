import * as fs from "fs";

export interface SaveFileUseCase {
  execute: (options: SaveFileOptions) => boolean;
}

export interface SaveFileOptions {
  fileContent: string;
  fileDestination: string;
  fileName: string;
}

export default class SaveFile implements SaveFileUseCase {
  constructor() {
    // repository: StorageRepository
  }

  execute(options: SaveFileOptions): boolean {
    const { fileContent, fileDestination, fileName } = options;

    try {
      fs.mkdirSync(fileDestination, { recursive: true });

      fs.writeFileSync(`${fileDestination}/${fileName}.txt`, fileContent);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }
}
