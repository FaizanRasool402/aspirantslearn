// Default FBISE classes + subjects. Admin can add more later from the dashboard.
const C = 'Compulsory', S = 'Science', A = 'Arts / Humanities', COM = 'I.Com';

export const CLASSES = [
  {
    name: '9th Class', shortName: '9th', slug: 'class-9', order: 1,
    description: 'FBISE 9th class (SSC Part-I) notes, MCQs, test series and important questions for all subjects.',
    subjects: [
      ['English', C, '📗'], ['Urdu', C, '📕'], ['Mathematics', C, '📐'], ['Islamiat', C, '🕌'],
      ['Tarjuma-tul-Quran', C, '📖'], ['Pakistan Studies', C, '🇵🇰'],
      ['Physics', S, '⚛️'], ['Chemistry', S, '⚗️'], ['Biology', S, '🧬'], ['Computer Science', S, '💻'],
      ['General Science', A, '🔬'], ['General Mathematics', A, '➗'],
    ],
  },
  {
    name: '10th Class', shortName: '10th', slug: 'class-10', order: 2,
    description: 'FBISE 10th class (SSC Part-II) notes, MCQs, test series and important questions for all subjects.',
    subjects: [
      ['English', C, '📗'], ['Urdu', C, '📕'], ['Mathematics', C, '📐'], ['Islamiat', C, '🕌'],
      ['Tarjuma-tul-Quran', C, '📖'], ['Pakistan Studies', C, '🇵🇰'],
      ['Physics', S, '⚛️'], ['Chemistry', S, '⚗️'], ['Biology', S, '🧬'], ['Computer Science', S, '💻'],
      ['General Science', A, '🔬'], ['General Mathematics', A, '➗'],
    ],
  },
  {
    name: '1st Year', shortName: '1st Year', slug: '1st-year', order: 3,
    description: 'FBISE 1st year (HSSC Part-I / FSc, ICS, I.Com) notes, MCQs, test series and important questions.',
    subjects: [
      ['English', C, '📗'], ['Urdu', C, '📕'], ['Islamiat', C, '🕌'], ['Tarjuma-tul-Quran', C, '📖'],
      ['Mathematics', S, '📐'], ['Physics', S, '⚛️'], ['Chemistry', S, '⚗️'], ['Biology', S, '🧬'],
      ['Computer Science', S, '💻'],
      ['Accounting', COM, '🧾'], ['Economics', COM, '📊'], ['Principles of Commerce', COM, '🏪'],
      ['Business Mathematics', COM, '🔢'],
    ],
  },
  {
    name: '2nd Year', shortName: '2nd Year', slug: '2nd-year', order: 4,
    description: 'FBISE 2nd year (HSSC Part-II / FSc, ICS, I.Com) notes, MCQs, test series and important questions.',
    subjects: [
      ['English', C, '📗'], ['Urdu', C, '📕'], ['Pakistan Studies', C, '🇵🇰'], ['Tarjuma-tul-Quran', C, '📖'],
      ['Mathematics', S, '📐'], ['Physics', S, '⚛️'], ['Chemistry', S, '⚗️'], ['Biology', S, '🧬'],
      ['Computer Science', S, '💻'],
      ['Accounting', COM, '🧾'], ['Economics', COM, '📊'], ['Commercial Geography', COM, '🌍'],
      ['Banking', COM, '🏦'], ['Business Statistics', COM, '📈'],
    ],
  },
];

// A few sample materials so the site is not empty on first run (admin can delete them).
export const SAMPLE_MATERIALS = [
  {
    classSlug: 'class-9', subjectSlug: 'physics', type: 'notes', chapter: 'Chapter 1',
    title: '9th Class Physics Chapter 1 Physical Quantities and Measurement Notes',
    description: 'Short and easy notes of FBISE 9th class Physics chapter 1: physical quantities, SI units, prefixes, scientific notation and measuring instruments.',
    language: 'en',
    content: `Physical Quantities
All measurable quantities are called physical quantities, e.g. length, mass, time and temperature.

Base Quantities
Physical quantities on the basis of which other quantities are expressed are called base quantities. There are seven base quantities: length, mass, time, electric current, temperature, intensity of light and amount of substance.

Derived Quantities
Quantities that are expressed in terms of base quantities are called derived quantities, e.g. speed, area, volume, force and pressure.

International System of Units (SI)
A world-wide system of units is called the International System of Units (SI). The SI unit of length is metre (m), mass is kilogram (kg) and time is second (s).

Scientific Notation
A way to write very large or very small numbers using powers of ten, e.g. 62750 = 6.275 × 10^4.

Measuring Instruments
Metre rule, Vernier callipers, screw gauge, physical balance, stopwatch and measuring cylinder.`,
  },
  {
    classSlug: 'class-9', subjectSlug: 'physics', type: 'mcqs', chapter: 'Chapter 1',
    title: '9th Class Physics Chapter 1 MCQs with Answers',
    description: 'Important multiple choice questions of FBISE 9th Physics chapter 1 with answers.',
    language: 'en',
    content: `1. The number of base units in SI is: (a) 3 (b) 6 (c) 7 (d) 9  — Answer: (c) 7
2. Which one is a derived unit? (a) metre (b) kilogram (c) second (d) newton  — Answer: (d) newton
3. Prefix "micro" stands for: (a) 10^-3 (b) 10^-6 (c) 10^-9 (d) 10^6  — Answer: (b) 10^-6
4. The least count of a Vernier callipers is: (a) 0.01 cm (b) 0.1 cm (c) 0.001 cm (d) 1 cm  — Answer: (a) 0.01 cm`,
  },
  {
    classSlug: 'class-10', subjectSlug: 'urdu', type: 'notes', chapter: 'سبق 1',
    title: '10th Class Urdu Notes سبق نمبر 1 خلاصہ اور سوالات',
    description: 'دسویں جماعت اردو (فیڈرل بورڈ) کے پہلے سبق کا خلاصہ، مشکل الفاظ کے معنی اور اہم سوالات۔',
    language: 'ur',
    content: `خلاصہ
یہ سبق طلبہ کو محنت، دیانت داری اور وقت کی قدر کا درس دیتا ہے۔ مصنف بتاتے ہیں کہ کامیابی کا راز مسلسل محنت میں ہے۔

مشکل الفاظ کے معنی
دیانت داری: ایمان داری
مسلسل: لگاتار
قدر: اہمیت

اہم سوالات
۱۔ مصنف کے نزدیک کامیابی کا راز کیا ہے؟
۲۔ وقت کی قدر کے بارے میں سبق میں کیا بتایا گیا ہے؟`,
  },
  {
    classSlug: '1st-year', subjectSlug: 'chemistry', type: 'important-questions', chapter: 'Chapter 1',
    title: '1st Year Chemistry Chapter 1 Important Short Questions',
    description: 'Most important short questions of FBISE 1st year Chemistry chapter 1 (Stoichiometry) for exams.',
    language: 'en',
    content: `1. Define mole and Avogadro's number.
2. Why is the actual yield always less than the theoretical yield?
3. What is a limiting reactant? Give an example.
4. Differentiate between empirical formula and molecular formula.
5. Calculate the number of molecules in 9 g of water.`,
  },
  {
    classSlug: '2nd-year', subjectSlug: 'mathematics', type: 'test-series', chapter: 'Full Book',
    title: '2nd Year Mathematics Test Series 2027 (FBISE)',
    description: 'Chapter-wise test series for FBISE 2nd year Mathematics to prepare for annual exams 2027.',
    language: 'en',
    content: `Test 1: Functions and Limits (Chapter 1)
Test 2: Differentiation (Chapter 2)
Test 3: Integration (Chapter 3)
Test 4: Analytic Geometry (Chapter 4)
Test 5: Full book half (Chapters 1-4)`,
  },
];
