import { Girl } from "../dto/app_dtos";

export interface FuckingPlayer {
    learnIt: <T>() => Promise<T>;
    createMessage: () => Promise<string | undefined>;
    analyseProfile: (images: string[]) => Promise<Girl | undefined>;
}