import { SceneManager } from "./SceneManager";

type color =
    'backgroundColor'
    | 'textColor'
    | 'grayColor'
    | 'yellowColor'
    | 'greenColor';
export type lang =
    'en'
    | 'it';

export class Engine {
    public colors: Record<color, string> = {
        'backgroundColor': 'bg-[#121213]',
        'textColor': 'text-[#ffffff]',
        'grayColor': 'bg-[#3a3a3c]',
        'yellowColor': 'bg-[#b59f3b]',
        'greenColor': 'bg-[#538d4e]',
    }
    public sceneManager: SceneManager;
    private difficulty: number;
    private letters: number;
    private attempts: number;
    private lang: lang;
    private word: string;

    public getLetters() { return this.letters; }
    public getAttempts() { return this.attempts; }
    public getDifficulty() { return this.difficulty; }
    public getLanguage() { return this.lang; }

    public constructor() {
        this.sceneManager = new SceneManager(this);
        this.difficulty = 3;
        this.letters = 5;
        this.attempts = this.letters - 1;
        this.lang = 'en';

        this.word = '';
    }

    public setDifficulty(difficulty: number) {
        if (difficulty < 1 || difficulty > 5) return false;

        this.difficulty = difficulty;
    }

    public setLetters(letters: number) {
        if (letters < 4 || letters > 10) return false;

        this.letters = letters;
        this.attempts = this.letters - 1;
    }

    public async startGame(lang: lang) {
        this.lang = lang;
        this.sceneManager.changeScene('game');

        this.word = await this.fetchRandomWord();
        console.log(this.word);

    }

    private async fetchRandomWord() {
        try {
            const response = await fetch(
                `https://random-word-api.herokuapp.com/word?length=${this.letters}&lang=${this.lang}&diff=${this.difficulty}`
            );

            const word = await response.json();
            return word[0];
        } catch (error) {
            return error;
        }
    }

    public destroy() { }
}