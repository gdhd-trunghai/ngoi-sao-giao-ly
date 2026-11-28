import type { RouteConfig } from '@react-router/dev/routes';
import { index, layout, route } from '@react-router/dev/routes';

export default [
  layout('demo/DemoLayout.tsx', [
    route('tai-khoan/quen-mat-khau/:preview?', 'demo/ForgotPassword.tsx'),
    route('tai-khoan/dat-lai-mat-khau/:preview?', 'demo/ResetPassword.tsx'),
    route('tai-khoan/:mode/:preview?', 'demo/Account.tsx'),
    route('cau-hoi', 'demo/QuestionGrid.tsx'),
    route('cau-hoi/:number/:preview?', 'demo/QuestionView.tsx'),
    route('ket-qua/:preview?', 'demo/Result.tsx'),
    route('nguoi-dung', 'demo/UserLayout.tsx', [
      index('demo/UserResults.tsx'),
      route('ho-so', 'demo/ProfileSettings.tsx'),
    ]),
    route('xep-hang/:mode?', 'demo/Leaderboard.tsx'),
    route('demo', 'demo/DemoIndex.tsx'),
    index('routes/home.tsx'),
  ]),
] satisfies RouteConfig;
