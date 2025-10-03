export interface ICommandHandler {
  execute(command: any): Promise<any>;
}
