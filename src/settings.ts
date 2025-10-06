import { readFileSync, writeFile, existsSync } from "fs";
import { IConfig } from "./types/IConfig";
import path from "path";

class Settings {
  private config_path: string = "config.json";
  public content_path: string;

  constructor() {
    const defaultPath = path.join(__dirname, "../public/videos");

    if (!existsSync(this.config_path)) {
      this.content_path = defaultPath;
      this.setPath(defaultPath);
    } else {
      const config: IConfig = JSON.parse(readFileSync("config.json", "utf-8"));
      const validPath = existsSync(config.path) ? config.path : defaultPath;

      this.content_path = validPath;
      if (validPath === defaultPath) {
        this.setPath(defaultPath);
      }
    }
  }

  createJSON(): object {
    return {
      path: this.content_path,
    };
  }

  async setPath(new_path: string) {
    this.content_path = new_path;
    await writeFile(
      "config.json",
      JSON.stringify(this.createJSON(), null, 2),
      console.log
    );
  }
}

export const settings = new Settings();
