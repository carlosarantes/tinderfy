import 'dotenv/config';
import fs from 'fs';
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";

import { encodeImageToDataUrl } from '../utils';
import { Player } from '../contracts'
import { Girl, GirlSchema } from '../dto/app_dtos';
import { ResponseInputMessageContentList } from 'openai/resources/responses/responses.mjs';
import { Skill } from 'openai/resources';

/**
 * DonJuan class implements the Player interface and provides methods to interact with the OpenAI API.
 * It can learn skills, create messages based on a girl's profile, and analyze profiles from images.
 */
export default class DonJuan implements Player {
    aiClient: OpenAI;
    skill: Skill | undefined;

    constructor() {
        this.aiClient = new OpenAI({
            apiKey: process.env.OPEN_AI_KEY
        });
    }

    async learnIt <Skill>() : Promise<Skill>{
        const skillsPage = await this.aiClient.skills.list();
        const existingSkill = skillsPage.data.find((s) => s.name === 'tinder-profile-analyzer-v2');

        if (existingSkill) {
            console.log(`Reusing existing skill: ${existingSkill.id} (v${existingSkill.default_version})`);
            this.skill = existingSkill;
            return existingSkill as Skill;
        }

        const createdSkill = await this.aiClient.skills.create({ 
            files: fs.createReadStream('src/skills/flirty.zip'), 
        });

        this.skill = createdSkill;

        return createdSkill as Skill;
    }

    async createMessage(girl_profile?: Girl): Promise<string | undefined> {
        const response = await this.aiClient.responses.create({
            model: "gpt-5.2",
            input: [
                {     
                    role: "user",
                    content: [
                        { 
                            type: "input_text",
                            text: `Create a message to this girl based on her profile. 
                                   Make it funny, flirty and simple in portuguese BR. 
                                   Please do not create a message that is too long, keep it short.
                                   Avoid robotic messages, make it sound like a real person.
                                   Avoid using too much emojis, use them sparingly otherwise it will not look natural.
                                   Try to do it in one single line.
                                   
                                   Use the following information about her: ${JSON.stringify(girl_profile)}` },
                    ],
                }
            ],
            tools: [
                {
                    type: "shell",
                    environment: {
                        type: "container_auto",
                        skills: [{ type: "skill_reference", skill_id: this.skill?.id || "" }],
                    },
                },
            ]
        })

        return response.output_text;
    }

    async analyseProfile(images: string[]) : Promise<Girl | undefined> { 
        const imgsSources = images.map((imagePath) => {
            return { type: "input_image", image_url: encodeImageToDataUrl(imagePath), detail: 'auto' };
        }) as ResponseInputMessageContentList;

        const response = await this.aiClient.responses.create({
                        model: "gpt-4o",
                        input: [
                            {
                                role: "user",
                                content: [
                                    { type: "input_text", text: `Check the images of this profile, return all information you can find in the format. Return it in a valid JSON format` },
                                    ...imgsSources, 
                                ],
                            },
                        ],
                         text: {
                            format: zodTextFormat(GirlSchema, "girl_profile"),
                        },
                    });

        return JSON.parse(response.output_text) as Girl;
    }
}