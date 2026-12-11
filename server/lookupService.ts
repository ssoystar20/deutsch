import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY 환경 변수가 설정되어 있지 않습니다.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const vocabularyResponseSchema = {
  type: Type.OBJECT,
  properties: {
    isValidGermanWord: {
      type: Type.BOOLEAN,
      description: '입력된 단어가 유효한 독일어 단어(원형, 활용형, 또는 약간의 오타를 포함한 인식 가능한 독일어)인지 여부.',
    },
    invalidReason: {
      type: Type.STRING,
      description: '유효하지 않은 경우 한국어로 안내 메시지. 유효하면 빈 문자열.',
    },
    inflectionAnalysis: {
      type: Type.OBJECT,
      properties: {
        isInflected: {
          type: Type.BOOLEAN,
          description: '학생이 입력한 검색어가 기본형(원형)이 아닌 활용형(동사 인칭/시제 변화, 명사 복수형/격변화, 형용사 비교급/어미변화 등)인 경우 true.',
        },
        searchedForm: {
          type: Type.STRING,
          description: '학생이 실제로 입력한 단어.',
        },
        baseForm: {
          type: Type.STRING,
          description: '인식된 기본형(동사 부정형, 명사는 관사 제외한 기본 단수형, 형용사 원급).',
        },
        recognitionExplanation: {
          type: Type.STRING,
          description: "한국어 설명. 활용형일 경우 예: \"입력하신 'isst'는 동사 'essen'(먹다)의 현재 시제 2인칭 단수(du isst) 및 3인칭 단수(er/sie/es isst) 불규칙 활용형입니다.\" 기본형일 경우 기본형 안내.",
        },
        grammaticalTag: {
          type: Type.STRING,
          description: "문법 표식 (예: 'Präsens · du / er / sie / es' 또는 'Plural · Nominativ' 또는 'Grundform').",
        },
        matchedPersonOrCase: {
          type: Type.STRING,
          description: "일치하는 인칭/시제/격 표기 (예: 'du / er / sie / es').",
        },
      },
      required: [
        'isInflected',
        'searchedForm',
        'baseForm',
        'recognitionExplanation',
        'grammaticalTag',
        'matchedPersonOrCase',
      ],
    },
    entry: {
      type: Type.OBJECT,
      properties: {
        lemma: { type: Type.STRING, description: '기본형 표제어 (명사의 경우 대문자 시작, 예: Haus, essen, groß).' },
        article: { type: Type.STRING, description: "명사인 경우 정관사 ('der', 'die', 'das'). 명사가 아니면 빈 문자열." },
        pluralForm: { type: Type.STRING, description: "명사인 경우 복수형 (예: 'die Häuser'). 명사가 아니거나 복수형이 없으면 빈 문자열." },
        partOfSpeech: { type: Type.STRING, description: "한국어+독일어 품사 표기 (예: '동사 (Verb)', '명사 (Nomen)', '형용사 (Adjektiv)')." },
        cefrLevel: { type: Type.STRING, description: "CEFR 수준 ('A1', 'A2', 'B1', 'B2', 'C1' 중 하나)." },
        ipa: { type: Type.STRING, description: "IPA 발음 기호 (예: '[ˈɛsn̩]')." },
        pronunciationKo: { type: Type.STRING, description: "한국어 발음 가이드 (예: '에센')." },
        coreMeaning: { type: Type.STRING, description: '가장 핵심적인 한국어 뜻 1~2개.' },
        detailedMeanings: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              meaning: { type: Type.STRING, description: '세부 뜻 (한국어)' },
              nuance: { type: Type.STRING, description: '뉘앙스나 쓰임 설명 (한국어)' },
              context: { type: Type.STRING, description: '자주 쓰이는 상황이나 연어 (독일어/한국어)' },
            },
            required: ['meaning', 'nuance', 'context'],
          },
        },
        memoryTip: {
          type: Type.STRING,
          description: '독일어 학습자를 위한 친절하고 기억에 남는 암기 팁 또는 주의할 문법 포인트 (한국어 1~2문장).',
        },
      },
      required: [
        'lemma',
        'article',
        'pluralForm',
        'partOfSpeech',
        'cefrLevel',
        'ipa',
        'pronunciationKo',
        'coreMeaning',
        'detailedMeanings',
        'memoryTip',
      ],
    },
    inflections: {
      type: Type.OBJECT,
      properties: {
        kind: {
          type: Type.STRING,
          description: "'verb', 'noun', 'adjective', 'other' 중 하나.",
        },
        summaryNote: {
          type: Type.STRING,
          description: '활용/변화 규칙 요약 (한국어 한 줄 설명).',
        },
        verbDetails: {
          type: Type.OBJECT,
          properties: {
            verbType: { type: Type.STRING, description: "예: '강변화 동사 (Starkes Verb · e → i 모음 교체)'" },
            auxiliaryVerb: { type: Type.STRING, description: "완료형 조동사 ('haben' 또는 'sein')" },
            partizipII: { type: Type.STRING, description: "과거분사 형태 (예: 'gegessen')" },
            praeteritum3rd: { type: Type.STRING, description: "과거형 3인칭 단수 (예: 'aß')" },
            imperativ: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING, description: "예: 'du (2인칭 단수)'" },
                  form: { type: Type.STRING, description: "예: 'Iss!'" },
                },
                required: ['label', 'form'],
              },
            },
            conjugationTable: {
              type: Type.ARRAY,
              description: 'ich, du, er / sie / es, wir, ihr, sie / Sie 순서의 6개 인칭 변화표.',
              items: {
                type: Type.OBJECT,
                properties: {
                  pronoun: { type: Type.STRING },
                  praesens: { type: Type.STRING },
                  praeteritum: { type: Type.STRING },
                  perfekt: { type: Type.STRING },
                  isMatched: {
                    type: Type.BOOLEAN,
                    description: '학생이 검색한 활용형과 일치하는 인칭 행이면 true (예: isst 검색 시 du 행과 er / sie / es 행이 true).',
                  },
                },
                required: ['pronoun', 'praesens', 'praeteritum', 'perfekt', 'isMatched'],
              },
            },
          },
          required: ['verbType', 'auxiliaryVerb', 'partizipII', 'praeteritum3rd', 'imperativ', 'conjugationTable'],
        },
        nounDeclension: {
          type: Type.OBJECT,
          properties: {
            singular: {
              type: Type.OBJECT,
              properties: {
                nominativ: { type: Type.STRING },
                genitiv: { type: Type.STRING },
                dativ: { type: Type.STRING },
                akkusativ: { type: Type.STRING },
              },
              required: ['nominativ', 'genitiv', 'dativ', 'akkusativ'],
            },
            plural: {
              type: Type.OBJECT,
              properties: {
                nominativ: { type: Type.STRING },
                genitiv: { type: Type.STRING },
                dativ: { type: Type.STRING },
                akkusativ: { type: Type.STRING },
              },
              required: ['nominativ', 'genitiv', 'dativ', 'akkusativ'],
            },
          },
          required: ['singular', 'plural'],
        },
        adjectiveComparison: {
          type: Type.OBJECT,
          properties: {
            positiv: { type: Type.STRING },
            komparativ: { type: Type.STRING },
            superlativ: { type: Type.STRING },
            declensionNote: { type: Type.STRING },
          },
          required: ['positiv', 'komparativ', 'superlativ', 'declensionNote'],
        },
      },
      required: ['kind', 'summaryNote'],
    },
    synonyms: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          meaning: { type: Type.STRING },
          nuanceDiff: { type: Type.STRING },
        },
        required: ['word', 'meaning', 'nuanceDiff'],
      },
    },
    antonyms: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          meaning: { type: Type.STRING },
          nuanceDiff: { type: Type.STRING },
        },
        required: ['word', 'meaning', 'nuanceDiff'],
      },
    },
    wordFamily: {
      type: Type.ARRAY,
      description: '명사형, 형용사형, 동사형, 파생어, 합성어 등 다른 품사 및 어족 (3~5개).',
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING, description: '독일어 단어 (관사 제외)' },
          article: { type: Type.STRING, description: '명사일 경우 der/die/das, 아니면 빈 문자열' },
          partOfSpeech: { type: Type.STRING, description: '품사 (예: 명사, 형용사, 분리동사)' },
          meaning: { type: Type.STRING, description: '한국어 뜻' },
          exampleShort: { type: Type.STRING, description: '짧은 연어 또는 짧은 예구' },
        },
        required: ['word', 'article', 'partOfSpeech', 'meaning', 'exampleShort'],
      },
    },
    examples: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          german: { type: Type.STRING },
          korean: { type: Type.STRING },
          highlightWord: { type: Type.STRING, description: '예문 속에서 실제로 등장한 해당 단어(또는 활용형) 문자열' },
          grammarNote: { type: Type.STRING, description: '문장 속 핵심 문법이나 표현 포인트 (한국어)' },
          level: { type: Type.STRING, description: 'A1, A2, B1 중 하나' },
        },
        required: ['german', 'korean', 'highlightWord', 'grammarNote', 'level'],
      },
    },
    quizzes: {
      type: Type.ARRAY,
      description: '해당 단어와 활용형을 복습하는 3개의 4지선다 퀴즈.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          typeLabel: { type: Type.STRING, description: "예: '활용형 맞추기', '문맥 빈칸 채우기', '품사·관사 확인'" },
          question: { type: Type.STRING, description: '한국어 질문' },
          germanPrompt: { type: Type.STRING, description: '문제에 포함된 독일어 문장이나 빈칸 문장 (없으면 빈 문자열)' },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          correctIndex: { type: Type.INTEGER, description: '정답 인덱스 (0~3)' },
          explanation: { type: Type.STRING, description: '정답 해설 (한국어)' },
        },
        required: ['id', 'typeLabel', 'question', 'germanPrompt', 'options', 'correctIndex', 'explanation'],
      },
    },
  },
  required: [
    'isValidGermanWord',
    'invalidReason',
    'inflectionAnalysis',
    'entry',
    'inflections',
    'synonyms',
    'antonyms',
    'wordFamily',
    'examples',
    'quizzes',
  ],
};

export interface LookupResult {
  status: number;
  body: Record<string, unknown>;
}

export async function lookupGermanWord(rawInput: unknown): Promise<LookupResult> {
  const rawQuery = typeof rawInput === 'string' ? rawInput.trim() : '';

  if (!rawQuery) {
    return {
      status: 400,
      body: { error: '검색할 독일어 단어를 입력해 주세요.' },
    };
  }

  if (rawQuery.length > 80) {
    return {
      status: 400,
      body: { error: '단어는 80자 이하로 입력해 주세요.' },
    };
  }

  try {
    const ai = getAiClient();

    const systemInstruction = `당신은 한국인 독일어 학습자를 돕는 친절하고 정확한 독일어 어학 튜터이자 사전 편찬자입니다.
학생이 독일어 단어의 기본형뿐만 아니라 활용형(예: 동사 변화형 'isst', 'ging', 'schlief', 'gelesen', 'machst', 명사 복수형 'Häuser', 'Bücher', 격변화 'dem Mann', 형용사 비교급/최상급 'größer', 'am besten' 등)을 그대로 입력해도 정확히 원형(기본형)을 찾아내야 합니다.

중요 규칙:
1. 입력어('${rawQuery}')가 어떤 기본형의 어떤 활용형인지 정확히 판별하세요.
   - 예: 'isst' 입력 시 -> isInflected: true, baseForm: 'essen', matchedPersonOrCase: 'du / er / sie / es', recognitionExplanation에 "입력하신 'isst'는 동사 'essen'(먹다)의 현재 시제 2인칭 단수(du isst) 및 3인칭 단수(er/sie/es isst) 불규칙 활용형입니다."라고 명확히 안내하세요.
   - verbDetails.conjugationTable의 6행('ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie') 중 검색어와 일치하는 인칭 행은 isMatched: true로 표시하세요.
2. 품사에 맞게 inflections.kind를 설정하고 해당하는 상세 필드를 반드시 채우세요:
   - 동사('verb'): verbDetails 전체 (6개 인칭 변화표 포함)
   - 명사('noun'): nounDeclension (단수/복수 1~4격 관사+명사 형태, 예: das Haus, des Hauses, dem Haus, das Haus / die Häuser, der Häuser, den Häusern, die Häuser)
   - 형용사('adjective'): adjectiveComparison (원급·비교급·최상급, 예: groß · größer · am größten)
   - 부사/전치사/기타('other'): summaryNote에 활용 특성 설명
3. 다른 품사 및 파생어(wordFamily)에는 명사형, 형용사형, 동사형, 관련 합성어 등 학습에 유용한 3~5개 단어를 꼭 포함하세요.
4. 유의어(synonyms) 2~4개, 반의어(antonyms) 1~3개(적절한 반의어가 없으면 대조 표현이라도 1개 이상 또는 빈 배열)를 제공하세요.
5. 예문(examples)은 3~4개 작성하되, 학생이 활용형을 검색했다면 그 활용형이 실제로 쓰인 예문을 최소 1개 이상 포함하세요.
6. 퀴즈(quizzes)는 반드시 4개의 선택지(options 길이 4)를 가진 3문제를 출제하고, correctIndex(0~3)가 options 배열의 실제 정답 위치와 정확히 일치하게 만드세요.
7. 독일어 철자, 정관사(der/die/das), 움라우트(ä, ö, ü, ß), 강변화/약변화 문법을 절대 틀리지 않도록 꼼꼼히 검증하세요.
8. 입력값이 독일어 단어로 전혀 볼 수 없는 무의미한 문자열이나 한국어/다른 언어 문장인 경우에만 isValidGermanWord: false로 응답하고 invalidReason에 친절한 안내를 적으세요.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `다음 독일어 검색어를 분석해 학습 페이지를 구성해 주세요: "${rawQuery}"`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: vocabularyResponseSchema,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    const text = (response.text ?? '').trim();
    if (!text) {
      return {
        status: 502,
        body: { error: 'AI 응답이 비어 있습니다. 잠시 후 다시 시도해 주세요.' },
      };
    }

    const parsed = JSON.parse(text) as Record<string, unknown>;
    return { status: 200, body: parsed };
  } catch (err: unknown) {
    console.error('Gemini API error:', err);
    const message = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
      return {
        status: 403,
        body: {
          error: 'API 키 권한을 확인할 수 없습니다. Settings > Secrets 패널에서 GEMINI_API_KEY를 확인해 주세요.',
        },
      };
    }
    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      return {
        status: 429,
        body: {
          error: '요청 한도가 일시적으로 초과되었습니다. 잠시 후 다시 시도해 주세요.',
        },
      };
    }
    if (message.includes('GEMINI_API_KEY')) {
      return {
        status: 500,
        body: {
          error: '서버에 GEMINI_API_KEY 환경 변수가 설정되어 있지 않습니다.',
        },
      };
    }
    return {
      status: 500,
      body: {
        error: '단어 분석 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      },
    };
  }
}
