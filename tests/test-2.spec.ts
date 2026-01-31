import { test, expect, Page, Locator } from '@playwright/test';


// ================= CONFIG TYPES =================
type Timeouts = {
  pageLoad: number;
  afterClear: number;
  translation: number;
  betweenTests: number;
};

type Selectors = {
  inputField: string;
  outputContainer: string;
};

const CONFIG: {
  url: string;
  timeouts: Timeouts;
  selectors: Selectors;
} = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer:
      'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};


// ================= TEST DATA TYPES =================
type TestCase = {
  tcId: string;
  name: string;
  input: string;
  expected: string;
  category: string;
  grammar: string;
  length: 'S' | 'M' | 'L';
};

type UiTestCase = {
  tcId: string;
  name: string;
  input: string;
  partialInput: string;
  expectedFull: string;
  category: string;
  grammar: string;
  length: 'S' | 'M' | 'L';
};

const TEST_DATA: {
  positive: TestCase[];
  negative: TestCase[];
  ui: UiTestCase;
} = {
  positive: [
    {
      tcId: 'Pos_Fun_001',
      name: 'Daily action statement',
      input: '  aayuboovan!',
      expected: 'ආයුබෝවන්!',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_002',
      name: 'Expressing a need',
      input: 'mama paasal yanavaa.',
      expected: 'මම පාසල් යනවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
   {
      tcId: 'Pos_Fun_003',
      name: 'Compound idea with cause',
      input: 'oya enavaanam mama balan innavaa.',
      expected: 'ඔය එනවානම් මම බලන් ඉන්නවා.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'S'
    },
     {
      tcId: 'Pos_Fun_004',
      name: 'Imperative command',
      input: 'vahaama natharavenna',
      expected: 'වහාම නතරවෙන්න',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_005',
      name: 'sentence',
      input: 'mama ehema karannaee.',
      expected: 'මම එහෙම කරන්නෑ.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_006',
      name: 'Past tense',
      input: 'api iiyee dhaval film baeluvaa',
      expected: 'ඉඅපි ඊයේ දවල් film බැලුවා',
      category: 'Daily language usage',
      grammar: ' Past tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_007',
      name: 'Future tense',
      input: 'mama heta naetum panthi yanavaa',
      expected: 'මම හෙට නැටුම් පන්ති යනවා',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_008',
      name: 'Compound sentence',
      input: 'mama gedhara yanavaa saha passe kaema kanavaa.',
      expected: 'මම ගෙදර යනවා සහ පස්සෙ කැම කනවා.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M',
    },
    {
      tcId: 'Pos_Fun_009',
      name: 'Complex sentence',
      input: 'oya enavaanam api ithin gedhara yanavaa.',
      expected: 'ඔයා එනවානම් අපි ඉතින් ගෙදර යනවා.',
      category: 'Daily language usage',
      grammar: 'Compound Sentence',
      length: 'M',
    },
    {
      tcId: 'Pos_Fun_0010',
      name: 'Polite request',
      input: 'karuNakaralaa mata udhav karanna puLuvandha?',
      expected: 'කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?',
      category: 'Greeting / request / response',
      grammar: ' Interrogative (question)',
      length: 'M',
    },
    {
      tcId: 'Pos_Fun_0011',
      name: 'Informal phrasing',
      input: 'hariyata karapan',
      expected: 'හරියට කරපන්',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0012',
      name: 'Repeated words',
      input: 'chuttak chuttak amaaru.',
      expected: 'චුට්ටක් චුට්ටක් අමාරු.',
      category: 'Word combination / phrase pattern',
      grammar: 'imple sentence',
      length: 'S',
    },
  {
      tcId: 'Pos_Fun_0013',
      name: 'Mixed English',
      input: 'Zoom meeting ekak thiyennee.',
      expected: 'Zoom meeting එකක් තියෙන්නේ.',
      category: ' Mixed Singlish + English ',
      grammar: 'Simple tense',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0014',
      name: 'Place name',
      input: 'api Colombo nagarayata yanna hadhannee.',
      expected: 'අපි Colombo නගරයට යන්න හදන්නේ.',
      category: 'Names / places / common English words',
      grammar: 'SIMPLE  tense',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0015',
      name: 'Abbreviation retained in imperative sentence',
      input: 'karuNaakaralaa mage NIC saha ID dekama upload karanna.',
      expected: 'කරුණාකරලා මගේ NIC සහ ID දෙකම upload කරන්න.',
      category: ' Punctuation / numbers ',
      grammar: 'Present tense',
      length: 'M',
    },
    {
      tcId: 'Pos_Fun_0016',
      name: 'Currency',
      input: 'Rs. 150000 gewanna.',
      expected: 'රු. 150000 ගෙවන්න.',
      category: ' Daily langu/age usage',
      grammar: 'Imperative (command)',
      length: 'S',
    },
  {
      tcId: 'Pos_Fun_0017',
      name: 'Time format',
      input: '1.30 PM enna.',
      expected: '1.30 PM එන්න.',
      category: ' Daily language usage',
      grammar: 'Compond sentences',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0018',
      name: 'Plural pronoun',
      input: 'api heta enavaa.',
      expected: 'අපි හෙට එනවා.',
      category: 'Pronoun variation (I/you/we/they)',
      grammar: 'Simple sentence',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0019',
      name: 'Formatting spaces',
      input: 'mama   paarata yanavaa.',
      expected: 'මම   පාරට යනවා.',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0020',
      name: 'Line break input',
      input: 'mama gedhara yanavaa.\napi passe kathaa karamu.',
      expected: 'මම ගෙදර යනවා.\nඅපි පස්සේ කතා කරමු.',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M',
    },
    {
      tcId: 'Pos_Fun_0021',
      name: 'Mixed-language request with technical terms + informal tone',
      input: 'machan mata adha Teams meeting ekee link eka WhatsApp karanna puLuvandha? FYI mama office ekee WiFi weak. 5.30 PM kalin send karanna.',
      expected: 'මචන් මට අද Teams meeting එකේ link එක WhatsApp කරන්න පුළුවන්ද? FYI මම office එකේ WiFi weak. 5.30 PM කලින් send කරන්න.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M',
    },
    {
      tcId: 'Pos_Fun_0022',
      name: 'Slang phrase',
      input: 'ela machan!',
      expected: 'එල මචං!',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0023',
      name: 'Negation pattern',
      input: 'mata eeka epaa.',
      expected: 'මට ඒක එපා.',
      category: 'Simple sentence',
      grammar: 'Negation (negative form)',
      length: 'S',
    },
    {
      tcId: 'Pos_Fun_0024',
      name: 'Question polite',
      input: 'puLuvandha mata eeka dhenna?',
      expected: 'පුළුවන්ද මට ඒක දෙන්න?',
      category: ' Greeting / request / response',
      grammar: ' Interrogative (question)',
      length: 'L',
    },




  ],

  negative: [
    {
      tcId: 'Neg_Fun_001',
      name: 'Incorrect pronoun spelling',
      input: 'oya hondin innwada?',
      expected: 'ඔයා හොඳින් ඉන්නවද?',
      category: 'Typographical error handling',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_002',
      name: 'Severe vowel removal',
      input: 'mta wtr one',
      expected: 'මට වතුර ඕනේ',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_003',
      name: 'Wrong tense formation',
      input: 'mama heta school giya',
      expected: 'මම හෙට පාසල් යන්නම්',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_004',
      name: 'Numbers inside words',
      input: 'mama 2gedhara yannava',
      expected: 'මම ගෙදර යන්නවා',
      category: 'Typographical error handling',
      grammar: 'Simple sentenc',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_005',
      name: 'Double language mix',
      input: 'mama bus ekata naginna try karanava',
      expected: 'මම bus එකට නැගින්න උත්සාහ කරනවා',
      category: 'Mixed Singlish + English',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_006',
      name: 'Excessive slang',
      input: 'mata wtr ekk dapan bn',
      expected: 'මට වතුර එකක් දාපන් බන්',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_007',
      name: 'Wrong plural marker',
      input: 'apita sindu kiyanna puluwan',
      expected: 'අපට සිංදු කියන්න පුළුවන්',
      category: 'Daily language usage',
      grammar: 'Plural form',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_008',
      name: 'Numbers only',
      input: '2468',
      expected: 'no output expected',
      category: 'Punctuation / numbers',
      grammar: 'numbers',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_009',
      name: 'URL inside sentence',
      input: 'mama gedhara yanna https://test.com passe ennam',
      expected: 'මම ගෙදර යන්න, පස්සේ එන්නම්',
      category: 'Formatting (spaces / line breaks',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0010',
      name: 'Unsupported shorthand',
      input: 'thnx machan',
      expected: 'thnx මචන්',
      category: 'Daily language usage',
      grammar: 'Slang / informal language',
      length: 'M'
    }
    

  ],

  ui: {
    tcId: 'Neg_UI_001',
    name: 'English words remain stable during typing',
    input: 'mama WhatsApp message ekak yawanava',
    partialInput: 'mama WhatsApp mes',
    expectedFull: 'මම WhatsApp message එකක් යවනවා',
    category: 'Mixed language handling',
    grammar: 'Present tense',
    length: 'M'
  }
};


// ================= PAGE OBJECT MODEL =================
class TranslatorPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToSite(): Promise<void> {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField(): Promise<Locator> {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField(): Promise<Locator> {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait(): Promise<void> {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text: string): Promise<void> {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput(): Promise<void> {
    await this.page.waitForFunction(() => {
      const elements = Array.from(
        document.querySelectorAll(
          '.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
        )
      );

      const output = elements.find(el => {
        const isInputField =
          el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
        return !isInputField && el.textContent && el.textContent.trim().length > 0;
      });

      return output !== undefined;
    }, { timeout: 10000 });

    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText(): Promise<string> {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text?.trim() || '';
  }

  async performTranslation(inputText: string): Promise<string> {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}


// ================= TEST SUITE =================
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator: TranslatorPage;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();

      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      await page.waitForTimeout(1500);

      let outputText = await output.textContent();
      expect((outputText ?? '').trim().length).toBeGreaterThan(0);

      await input.pressSequentially(
        TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length),
        { delay: 150 }
      );

      await translator.waitForOutput();

      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);

      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});