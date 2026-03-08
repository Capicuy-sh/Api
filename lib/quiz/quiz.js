import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// La raíz es /lib/quiz/
const quizFolder = __dirname; 
let allQuestions = [];

const getPriceByDiff = (diff) => {
    const d = diff.toLowerCase().trim();
    const prices = {
        'facil': 1000, 'normal': 3000, 'dificil': 8000,
        'muy dificil': 20000, 'pesadilla': 50000, 'infierno': 150000
    };
    return prices[d] || 500;
};

const loadQuizzes = async () => {
    const difficulties = ['facil', 'normal', 'dificil', 'muy dificil', 'pesadilla', 'infierno'];
    allQuestions = []; 

    for (const diff of difficulties) {
        const diffPath = path.join(quizFolder, diff);
        if (fs.existsSync(diffPath)) {
            const files = fs.readdirSync(diffPath).filter(f => f.endsWith('.js'));
            for (const file of files) {
                try {
                    const filePath = pathToFileURL(path.join(diffPath, file)).href;
                    // Forzamos actualización de caché en la importación de las preguntas
                    const module = await import(`${filePath}?update=${Date.now()}`);
                    if (module && module.data) {
                        const categoryName = path.parse(file).name.toLowerCase();
                        allQuestions.push(...module.data.map(q => ({
                            ...q,
                            difficulty: diff,
                            category: categoryName,
                            value: getPriceByDiff(diff)
                        })));
                    }
                } catch (e) {
                    console.error(chalk.red(`❌ [Quiz Indexer] Error: ${e.message}`));
                }
            }
        }
    }
};

await loadQuizzes();
export const questions = allQuestions;
export const getCategoriesByDifficulty = (diff) => [...new Set(allQuestions.filter(q => q.difficulty === diff.toLowerCase()).map(q => q.category))];
