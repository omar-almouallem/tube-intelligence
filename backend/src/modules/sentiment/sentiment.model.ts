import natural from "natural";
import { labeledData } from "./training-data";

const classifier = new natural.BayesClassifier();

labeledData.forEach(item => {
    classifier.addDocument(item.text.toLowerCase(), item.label);
});

classifier.train();

export default classifier;
