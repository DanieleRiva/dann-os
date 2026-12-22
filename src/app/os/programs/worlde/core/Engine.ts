import { SceneManager } from "./SceneManager";

type Color =
    'backgroundColor'
    | 'textColor'
    | 'grayColor'
    | 'yellowColor'
    | 'greenColor';

export type Lang =
    'en'
    | 'it';

export type WordError =
    'short'
    | 'notFound';

export const KEYS = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
    'ENTER', 'BACKSPACE',
] as const;
export type KEY = typeof KEYS[number];

export type LetterStatus = 'absent' | 'present' | 'correct';

export class Engine {
    public colors: Record<Color, string> = {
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
    private lang: Lang;
    private hiddenWord: string;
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

        this.hiddenWord = '';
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

    public async startGame(lang: Lang) {
        this.lang = lang;
        this.words = await this.fetchWordsDatabase();
        this.hiddenWord = await this.fetchRandomWord();
        console.log(this.hiddenWord);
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

    public checkCurrentString(currentString: string): WordError | LetterStatus[] {
        const status: LetterStatus[] = [];
        const correctIndeces: number[] = [];
        const presentIndeces: number[] = [];
        let wordForYellow: string = this.hiddenWord;

        if (currentString.length < this.hiddenWord.length) return 'short';
        if (!this.words.includes(currentString)) return 'notFound';

        for (let i = 0; i < this.letters; i++) {
            if (currentString[i] === this.hiddenWord[i]) {
                status[i] = 'correct';
                correctIndeces.push(i);

                console.log(`${this.hiddenWord[i]} -> correct`);
            }
        }

        let counter = 0;
        correctIndeces.forEach((index) => {
            index -= counter;

            if (index > wordForYellow.length - 1 || index < 0) return '';
            wordForYellow = wordForYellow.slice(0, index) + wordForYellow.slice(index + 1);
            counter++;
        });

        console.log("Word after removing correct letters: " + wordForYellow);

        for (let i = 0; i < this.letters; i++) {
            if (correctIndeces.includes(i)) continue;

            if (wordForYellow.includes(currentString[i])) {
                status[i] = 'present';
                presentIndeces.push(i);

                console.log(`${currentString[i]} -> present`);
            }
        }

        for (let i = 0; i < this.letters; i++) {
            if (correctIndeces.includes(i) || presentIndeces.includes(i)) continue;

            status[i] = 'absent';
        }

        return status;
    }

    public destroy() { }
}