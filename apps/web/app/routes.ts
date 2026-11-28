import type { RouteConfig } from '@react-router/dev/routes';
import { index, layout, route } from '@react-router/dev/routes';

export default [
  layout('routes/demo-layout.tsx', [
    index('routes/sign-in.tsx', { id: 'home' }),
    route('tai-khoan/dang-nhap/:preview?', 'routes/sign-in.tsx'),
    route('tai-khoan/dang-ky/:preview?', 'routes/sign-up.tsx'),
    route('tai-khoan/quen-mat-khau/da-gui', 'routes/forgot-password-sent.tsx'),
    route('tai-khoan/quen-mat-khau/:preview?', 'routes/forgot-password.tsx'),
    route('tai-khoan/dat-lai-mat-khau/het-han', 'routes/reset-password-expired.tsx'),
    route('tai-khoan/dat-lai-mat-khau/thanh-cong', 'routes/reset-password-done.tsx'),
    route('tai-khoan/dat-lai-mat-khau/:preview?', 'routes/reset-password.tsx'),
    route('cau-hoi', 'routes/questions.tsx'),
    route('cau-hoi/:number', 'routes/question.tsx'),
    route('cau-hoi/:number/mat-ket-noi', 'routes/question-connection-lost.tsx'),
    route('ket-qua', 'routes/result.tsx'),
    route('ket-qua/mau', 'routes/result-private.tsx'),
    route('ket-qua/cong-khai', 'routes/result-public.tsx'),
    route('nguoi-dung', 'routes/user-layout.tsx', [
      index('routes/user-results.tsx'),
      route('ho-so', 'routes/profile-settings.tsx'),
    ]),
    route('xep-hang', 'routes/leaderboard.tsx'),
    route('xep-hang/trong', 'routes/leaderboard-empty.tsx'),
    route('xep-hang/cong-khai', 'routes/leaderboard-public.tsx'),
    route('xep-hang/khach', 'routes/leaderboard-guest.tsx'),
    route('demo', 'routes/demo-index.tsx'),
  ]),
] satisfies RouteConfig;
