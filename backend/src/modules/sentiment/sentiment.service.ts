import natural from "natural";
import { labeledData } from "./training-data";

let classifier: natural.BayesClassifier | null = null;

export function initSentimentModel() {
    if (classifier) return;

    classifier = new natural.BayesClassifier();

    labeledData.forEach(item => {
        classifier!.addDocument(item.text.toLowerCase(), item.label);
    });

    classifier.train();
    console.log("Sentiment model trained ✅");
}

export function analyzeComment(comment: string) {
    if (!classifier) {
        throw new Error("Sentiment model not initialized");
    }

    const result = classifier.getClassifications(comment.toLowerCase());

    return {
        sentiment: result[0].label,
        confidence: Number(result[0].value.toFixed(2))
    };
}
