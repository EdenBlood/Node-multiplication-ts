export interface CreateTableUseCase {
  execute: (options: CreateTableOptions) => string;
}

export interface CreateTableOptions {
  base: number;
  limit?: number;
}

export default class CreateTable implements CreateTableUseCase {
  constructor() {
    // Dependency Injection - DI
  }

  execute({ base, limit = 10 }: CreateTableOptions) {
    let outputMessage = "";

    for (let i: number = 1; i <= limit; i++) {
      outputMessage += `${base} x ${i} = ${base * i}\n`;
    }

    return outputMessage;
  }
}
