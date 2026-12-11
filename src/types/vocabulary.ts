export interface InflectionAnalysis {
  isInflected: boolean;
  searchedForm: string;
  baseForm: string;
  recognitionExplanation: string;
  grammaticalTag: string;
  matchedPersonOrCase: string;
}

export interface DetailedMeaning {
  meaning: string;
  nuance: string;
  context: string;
}

export interface WordEntry {
  lemma: string;
  article: string;
  pluralForm: string;
  partOfSpeech: string;
  cefrLevel: string;
  ipa: string;
  pronunciationKo: string;
  coreMeaning: string;
  detailedMeanings: DetailedMeaning[];
  memoryTip: string;
}

export interface VerbConjugationRow {
  pronoun: string;
  praesens: string;
  praeteritum: string;
  perfekt: string;
  isMatched: boolean;
}

export interface ImperativItem {
  label: string;
  form: string;
}

export interface VerbDetails {
  verbType: string;
  auxiliaryVerb: string;
  partizipII: string;
  praeteritum3rd: string;
  imperativ: ImperativItem[];
  conjugationTable: VerbConjugationRow[];
}

export interface NounCases {
  nominativ: string;
  genitiv: string;
  dativ: string;
  akkusativ: string;
}

export interface NounDeclension {
  singular: NounCases;
  plural: NounCases;
}

export interface AdjectiveComparison {
  positiv: string;
  komparativ: string;
  superlativ: string;
  declensionNote: string;
}

export interface Inflections {
  kind: 'verb' | 'noun' | 'adjective' | 'other';
  summaryNote: string;
  verbDetails?: VerbDetails;
  nounDeclension?: NounDeclension;
  adjectiveComparison?: AdjectiveComparison;
}

export interface RelatedWord {
  word: string;
  meaning: string;
  nuanceDiff: string;
}

export interface WordFamilyItem {
  word: string;
  article: string;
  partOfSpeech: string;
  meaning: string;
  exampleShort: string;
}

export interface ExampleSentence {
  german: string;
  korean: string;
  highlightWord: string;
  grammarNote: string;
  level: string;
}

export interface QuizQuestion {
  id: string;
  typeLabel: string;
  question: string;
  germanPrompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface VocabularyStudyData {
  isValidGermanWord: boolean;
  invalidReason?: string;
  inflectionAnalysis: InflectionAnalysis;
  entry: WordEntry;
  inflections: Inflections;
  synonyms: RelatedWord[];
  antonyms: RelatedWord[];
  wordFamily: WordFamilyItem[];
  examples: ExampleSentence[];
  quizzes: QuizQuestion[];
}

export interface SavedWordSummary {
  lemma: string;
  article: string;
  coreMeaning: string;
  partOfSpeech: string;
  cefrLevel: string;
  searchedFrom?: string;
  savedAt: number;
  starred: boolean;
  data: VocabularyStudyData;
}
