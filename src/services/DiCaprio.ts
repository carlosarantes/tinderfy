import { Player } from "../contracts";
import { Girl } from "../dto/app_dtos";

/**
 * DiCaprio class implements the Player interface and provides methods to interact with the Claude API.
 * It can learn skills, create messages based on a girl's profile, and analyze profiles from images.
 */
export default class DiCaprio implements Player {
    async learnIt<T>(): Promise<T> {
        throw new Error("Method not implemented.");
    }

    async createMessage(): Promise<string | undefined> {
        throw new Error("Method not implemented.");
    }

    async analyseProfile(images: string[]): Promise<Girl | undefined> {
        throw new Error("Method not implemented.");
    }
}