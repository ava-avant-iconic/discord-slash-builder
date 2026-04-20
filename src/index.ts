// TODO: Implement discord-slash-builder
export interface CommandOption {
  name: string;
  description: string;
  type: "string" | "integer" | "boolean" | "user" | "channel" | "role";
  required?: boolean;
  choices?: string[];
}

export interface SlashCommandDefinition {
  name: string;
  description: string;
  options?: CommandOption[];
  handler?: (interaction: unknown) => Promise<void>;
}

export class SlashCommand {
  private options: CommandOption[] = [];
  private handlerFn?: (interaction: unknown) => Promise<void>;

  constructor(public name: string, public description: string) {}

  stringOption(name: string, description: string, opts?: { required?: boolean; choices?: string[] }): this {
    this.options.push({ name, description, type: "string", ...opts });
    return this;
  }

  handler(fn: (interaction: unknown) => Promise<void>): this {
    this.handlerFn = fn;
    return this;
  }

  toJSON(): SlashCommandDefinition {
    return { name: this.name, description: this.description, options: this.options, handler: this.handlerFn };
  }
}
