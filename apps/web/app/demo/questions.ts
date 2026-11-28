type Question = Readonly<{
  number: number;
  prompt: string;
  options: readonly string[];
  correct: string;
  points: number;
}>;

const QUESTION_POINTS = 5;

export const questions: readonly Question[] = [
  {
    number: 1,
    prompt: 'Ai đã tạo dựng trời đất?',
    options: ['Thiên Chúa', 'Ông Môsê', 'Thánh Phêrô', 'Vua Đavít'],
    correct: 'Thiên Chúa',
  },
  {
    number: 2,
    prompt: 'Chúa Giêsu sinh ra tại đâu?',
    options: ['Nadarét', 'Bêlem', 'Giêrusalem', 'Caphácnaum'],
    correct: 'Bêlem',
  },
  {
    number: 3,
    prompt: 'Chúa Giêsu dạy các môn đệ đọc kinh nào?',
    options: ['Kinh Kính Mừng', 'Kinh Lạy Cha', 'Kinh Tin Kính', 'Kinh Sáng Danh'],
    correct: 'Kinh Lạy Cha',
  },
  {
    number: 4,
    prompt: 'Ai đã làm phép rửa cho Chúa Giêsu tại sông Giođan?',
    options: ['Thánh Phêrô', 'Thánh Giuse', 'Thánh Gioan Tẩy Giả', 'Thánh Phaolô'],
    correct: 'Thánh Gioan Tẩy Giả',
  },
  {
    number: 5,
    prompt: 'Hội Thánh mừng Chúa Giêsu sống lại vào lễ nào?',
    options: ['Lễ Giáng Sinh', 'Lễ Hiện Xuống', 'Lễ Phục Sinh', 'Lễ Truyền Tin'],
    correct: 'Lễ Phục Sinh',
  },
  {
    number: 6,
    prompt: 'Có bao nhiêu bí tích trong Hội Thánh Công giáo?',
    options: ['Ba', 'Năm', 'Bảy', 'Mười'],
    correct: 'Bảy',
  },
].map((question) => ({ ...question, points: QUESTION_POINTS }));

export const maximumScore = questions.reduce((total, question) => total + question.points, 0);

export const sampleAnswers: Readonly<Record<number, string>> = {
  1: 'Thiên Chúa',
  2: 'Nadarét',
};

export const statusLabels = {
  pending: 'Chưa trả lời',
  correct: 'Trả lời đúng',
  incorrect: 'Cần xem lại',
} as const;

export function answerStatus(answer: string | undefined, question: Question): keyof typeof statusLabels {
  if (answer === undefined) return 'pending';
  return answer === question.correct ? 'correct' : 'incorrect';
}
