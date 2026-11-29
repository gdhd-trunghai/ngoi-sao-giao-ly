import { messages } from '../i18n/messages';
import { questions } from './questions';

export const publishedExample = { name: messages.publishedExampleName, score: 25 } as const;

export const demoScenes = [
  {
    label: messages.scenes.account.title,
    pages: [
      { label: messages.scenes.account.pages.signIn, path: '/' },
      { label: messages.scenes.account.pages.signUp, path: '/tai-khoan/dang-ky' },
      { label: messages.scenes.account.pages.signUpMissingInfo, path: '/tai-khoan/dang-ky/thieu-thong-tin' },
      { label: messages.scenes.account.pages.signUpInvalidEmail, path: '/tai-khoan/dang-ky/email-khong-hop-le' },
      { label: messages.scenes.account.pages.signUpEmailTaken, path: '/tai-khoan/dang-ky/email-da-dung' },
      { label: messages.scenes.account.pages.signInWrongCredentials, path: '/tai-khoan/dang-nhap/sai-thong-tin' },
      { label: messages.scenes.account.pages.forgotPassword, path: '/tai-khoan/quen-mat-khau' },
      { label: messages.scenes.account.pages.forgotPasswordInvalidEmail, path: '/tai-khoan/quen-mat-khau/email-khong-hop-le' },
      { label: messages.scenes.account.pages.forgotPasswordUnknownEmail, path: '/tai-khoan/quen-mat-khau/email-khong-ton-tai' },
      { label: messages.scenes.account.pages.forgotPasswordSent, path: '/tai-khoan/quen-mat-khau/da-gui' },
      { label: messages.scenes.account.pages.resetPassword, path: '/tai-khoan/dat-lai-mat-khau' },
      { label: messages.scenes.account.pages.resetPasswordTooShort, path: '/tai-khoan/dat-lai-mat-khau/mat-khau-ngan' },
      { label: messages.scenes.account.pages.resetPasswordMismatch, path: '/tai-khoan/dat-lai-mat-khau/mat-khau-khong-khop' },
      { label: messages.scenes.account.pages.resetPasswordExpired, path: '/tai-khoan/dat-lai-mat-khau/het-han' },
      { label: messages.scenes.account.pages.resetPasswordDone, path: '/tai-khoan/dat-lai-mat-khau/thanh-cong' },
      { label: messages.scenes.account.pages.userResults, path: '/nguoi-dung' },
      { label: messages.scenes.account.pages.profileSettings, path: '/nguoi-dung/ho-so' },
    ],
  },
  {
    label: messages.scenes.quiz.title,
    pages: [
      { label: messages.scenes.quiz.pages.questionList, path: '/ngoi-sao-giao-ly' },
      { label: messages.scenes.quiz.pages.answeredCorrectly, path: '/ngoi-sao-giao-ly/1' },
      { label: messages.scenes.quiz.pages.answeredIncorrectly, path: '/ngoi-sao-giao-ly/2' },
      { label: messages.scenes.quiz.pages.unanswered, path: '/ngoi-sao-giao-ly/3' },
      { label: messages.scenes.quiz.pages.connectionLost, path: '/ngoi-sao-giao-ly/3/mat-ket-noi' },
    ],
  },
  {
    label: messages.scenes.results.title,
    pages: [
      { label: messages.scenes.results.pages.incompleteAttempt, path: '/ket-qua' },
      { label: messages.scenes.results.pages.packOpen, path: '/ket-qua/pack-1' },
      { label: messages.scenes.results.pages.packEnded, path: '/ket-qua/pack-0' },
      { label: messages.scenes.results.pages.packUpcoming, path: '/ket-qua/pack-2' },
      { label: messages.scenes.results.pages.leaderboard, path: '/xep-hang' },
      { label: messages.scenes.results.pages.leaderboardEmpty, path: '/xep-hang/trong' },
      { label: messages.scenes.results.pages.leaderboardGuest, path: '/xep-hang/khach' },
    ],
  },
] as const;

function scenePaths(scene: (typeof demoScenes)[number]) {
  return scene.pages.map(({ path }) => path);
}

export const staticPaths = [
  ...new Set([
    '/demo',
    '/xep-hang/cong-khai',
    ...demoScenes.flatMap(scenePaths),
    ...questions.map(({ number }) => `/ngoi-sao-giao-ly/${number}`),
  ]),
];
