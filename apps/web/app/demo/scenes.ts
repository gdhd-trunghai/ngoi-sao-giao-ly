import { activityMessages } from '../activities/activityMessages';
import { messages } from '../i18n/messages';

export const publishedExample = { name: messages.publishedExampleName, score: 25 } as const;

export const demoScenes = [
  {
    label: messages.scenes.account.title,
    pages: [
      { label: messages.scenes.account.pages.signIn, path: '/xac-thuc/dang-nhap' },
      { label: messages.scenes.account.pages.signUp, path: '/xac-thuc/dang-ky' },
      { label: messages.scenes.account.pages.signUpMissingInfo, path: '/xac-thuc/dang-ky/thieu-thong-tin' },
      { label: messages.scenes.account.pages.signUpInvalidEmail, path: '/xac-thuc/dang-ky/email-khong-hop-le' },
      { label: messages.scenes.account.pages.signUpEmailTaken, path: '/xac-thuc/dang-ky/email-da-dung' },
      { label: messages.scenes.account.pages.signInWrongCredentials, path: '/xac-thuc/dang-nhap/sai-thong-tin' },
      { label: messages.scenes.account.pages.forgotPassword, path: '/xac-thuc/quen-mat-khau' },
      { label: messages.scenes.account.pages.forgotPasswordInvalidEmail, path: '/xac-thuc/quen-mat-khau/email-khong-hop-le' },
      { label: messages.scenes.account.pages.forgotPasswordUnknownEmail, path: '/xac-thuc/quen-mat-khau/email-khong-ton-tai' },
      { label: messages.scenes.account.pages.forgotPasswordSent, path: '/xac-thuc/quen-mat-khau/da-gui' },
      { label: messages.scenes.account.pages.resetPassword, path: '/xac-thuc/dat-lai-mat-khau' },
      { label: messages.scenes.account.pages.resetPasswordTooShort, path: '/xac-thuc/dat-lai-mat-khau/mat-khau-ngan' },
      { label: messages.scenes.account.pages.resetPasswordMismatch, path: '/xac-thuc/dat-lai-mat-khau/mat-khau-khong-khop' },
      { label: messages.scenes.account.pages.resetPasswordExpired, path: '/xac-thuc/dat-lai-mat-khau/het-han' },
      { label: messages.scenes.account.pages.resetPasswordDone, path: '/xac-thuc/dat-lai-mat-khau/thanh-cong' },
      { label: messages.scenes.account.pages.userResults, path: '/nguoi-dung' },
      { label: messages.scenes.account.pages.profileSettings, path: '/nguoi-dung/ho-so' },
    ],
  },
  {
    label: messages.scenes.quiz.title,
    pages: [
      { label: messages.scenes.quiz.pages.questionList, path: '/ngoi-sao-giao-ly' },
    ],
  },
  {
    label: activityMessages.title,
    pages: [{ label: activityMessages.title, path: '/lich-hoat-dong' }],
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
  ]),
];
