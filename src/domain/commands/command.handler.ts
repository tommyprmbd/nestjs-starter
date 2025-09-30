export interface CommandHandler {
  execute(command: any): Promise<any>;
}
