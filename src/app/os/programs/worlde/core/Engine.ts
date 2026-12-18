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

export const KEYS = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
    'ENTER', 'BACKSPACE',
] as const;
export type KEY = typeof KEYS[number];

export type LetterStatus = 'absent' | 'present' | 'correct';

export class Engine {
    public colors: Record<color, string> = {
        'backgroundColor': 'bg-[#121213]',
        'textColor': 'text-[#ffffff]',
        'grayColor': 'bg-[#3a3a3c]',
        'yellowColor': 'bg-[#b59f3b]',
        'greenColor': 'bg-[#538d4e]',
    }
    public keys: Partial<Record<KEY, LetterStatus>> = {}
    public sceneManager: SceneManager;
    private difficulty: number;
    private letters: number;
    private attempts: number;
    private lang: lang;
    private word: string;
    private words: string[];

    public getLetters() { return this.letters; }
    public getAttempts() { return this.attempts; }
    public getDifficulty() { return this.difficulty; }
    public getLanguage() { return this.lang; }

    public constructor() {
        this.sceneManager = new SceneManager(this);
        this.difficulty = 3;
        this.letters = 5;
        this.attempts = this.letters + 1;
        this.lang = 'en';

        this.word = '';
        this.words = [];
    }

    public init() {
    }

    public setDifficulty(difficulty: number) {
        if (difficulty < 1 || difficulty > 5) return false;

        this.difficulty = difficulty;
    }

    public setLetters(letters: number) {
        if (letters < 4 || letters > 10) return false;

        this.letters = letters;
        this.attempts = this.letters + 1;
    }

    public async startGame(lang: lang) {
        this.lang = lang;
        this.words = await this.fetchWordsDatabase();
        this.word = await this.fetchRandomWord();
        console.log(this.word);
        this.keys = {};

        if (this.words)
            this.sceneManager.changeScene('game');
    }

    private async fetchWordsDatabase() {
        try {
            const response = await fetch(
                `/programs/wordle/words/${this.lang}-${this.letters}.json`
            );
            if (!response.ok) return false;

            return await response.json();
        } catch (error) {
            return error;
        }
    }

    private async fetchRandomWord() {
        try {
            const response = await fetch(
                `/programs/wordle/words/${this.lang}-${this.letters}-levels.json`
            );
            if (!response.ok) return false;

            let words = await response.json();
            words = words[this.difficulty];

            return words[Math.floor(Math.random() * words.length)];
        } catch (error) {
            return error;
        }
    }

    public checkCurrentString() {

    }

    public destroy() { }
}