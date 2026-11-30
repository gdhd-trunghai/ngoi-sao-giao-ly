import type { RouteConfig } from '@react-router/dev/routes';
import { index, layout, route } from '@react-router/dev/routes';

export default [
  layout('routes/demo-layout.tsx', [
    index('routes/home.tsx'),
    layout('routes/auth-layout.tsx', [
      route('xac-thuc/dang-nhap/:preview?', 'routes/sign-in.tsx'),
      route('xac-thuc/dang-ky/:preview?', 'routes/sign-up.tsx'),
      route('xac-thuc/quen-mat-khau/da-gui', 'routes/forgot-password-sent.tsx'),
      route('xac-thuc/quen-mat-khau/:preview?', 'routes/forgot-password.tsx'),
      route('xac-thuc/dat-lai-mat-khau/het-han', 'routes/reset-password-expired.tsx'),
      route('xac-thuc/dat-lai-mat-khau/thanh-cong', 'routes/reset-password-done.tsx'),
      route('xac-thuc/dat-lai-mat-khau/:preview?', 'routes/reset-password.tsx'),
    ]),
    layout('routes/site-layout.tsx', [
      route('ngoi-sao-giao-ly', 'routes/questions.tsx'),
      route('lich-hoat-dong', 'routes/activities.tsx'),
      route('ket-qua', 'routes/result.tsx'),
      route('ket-qua/:packId', 'routes/pack-detail.tsx'),
      route('nguoi-dung', 'routes/user-layout.tsx', [
        index('routes/user-results.tsx'),
        route('ho-so', 'routes/profile-settings.tsx'),
    ]),
    route('xep-hang', 'routes/leaderboard.tsx'),
    route('xep-hang/trong', 'routes/leaderboard-empty.tsx'),
    route('xep-hang/cong-khai', 'routes/leaderboard-public.tsx'),
    route('demo', 'routes/demo-index.tsx'),
    ]),
  ]),
] satisfies RouteConfig;
