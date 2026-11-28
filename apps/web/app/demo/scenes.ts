import { questions } from './questions';

export const publishedExample = { name: 'Nguyễn An', score: 25 } as const;

export const demoScenes = [
  {
    label: 'Tài khoản',
    pages: [
      { label: 'Đăng nhập', path: '/' },
      { label: 'Đăng ký', path: '/tai-khoan/dang-ky' },
      { label: 'Thiếu thông tin đăng ký', path: '/tai-khoan/dang-ky/thieu-thong-tin' },
      { label: 'Email không hợp lệ', path: '/tai-khoan/dang-ky/email-khong-hop-le' },
      { label: 'Email đã được dùng', path: '/tai-khoan/dang-ky/email-da-dung' },
      { label: 'Sai thông tin đăng nhập', path: '/tai-khoan/dang-nhap/sai-thong-tin' },
      { label: 'Quên mật khẩu', path: '/tai-khoan/quen-mat-khau' },
      { label: 'Email không hợp lệ khi quên mật khẩu', path: '/tai-khoan/quen-mat-khau/email-khong-hop-le' },
      { label: 'Email chưa đăng ký', path: '/tai-khoan/quen-mat-khau/email-khong-ton-tai' },
      { label: 'Đã gửi liên kết đặt lại', path: '/tai-khoan/quen-mat-khau/da-gui' },
      { label: 'Đặt lại mật khẩu', path: '/tai-khoan/dat-lai-mat-khau' },
      { label: 'Mật khẩu mới quá ngắn', path: '/tai-khoan/dat-lai-mat-khau/mat-khau-ngan' },
      { label: 'Hai mật khẩu không khớp', path: '/tai-khoan/dat-lai-mat-khau/mat-khau-khong-khop' },
      { label: 'Liên kết hết hạn', path: '/tai-khoan/dat-lai-mat-khau/het-han' },
      { label: 'Đặt lại thành công', path: '/tai-khoan/dat-lai-mat-khau/thanh-cong' },
      { label: 'Kết quả trong trang người dùng', path: '/nguoi-dung' },
      { label: 'Cài đặt hồ sơ', path: '/nguoi-dung/ho-so' },
    ],
  },
  {
    label: 'Làm bài',
    pages: [
      { label: 'Danh sách câu hỏi', path: '/cau-hoi' },
      { label: 'Câu đã trả lời đúng', path: '/cau-hoi/1' },
      { label: 'Câu đã trả lời sai', path: '/cau-hoi/2' },
      { label: 'Câu chưa trả lời', path: '/cau-hoi/3' },
      { label: 'Mất kết nối khi gửi đáp án', path: '/cau-hoi/3/mat-ket-noi' },
    ],
  },
  {
    label: 'Kết quả và bảng xếp hạng',
    pages: [
      { label: 'Bài làm chưa hoàn thành', path: '/ket-qua' },
      { label: 'Kết quả riêng tư', path: '/ket-qua/mau' },
      { label: 'Kết quả công khai', path: '/ket-qua/cong-khai' },
      { label: 'Bảng xếp hạng có kết quả', path: '/xep-hang' },
      { label: 'Bảng xếp hạng trống', path: '/xep-hang/trong' },
      { label: 'Bảng xếp hạng khi chưa đăng nhập', path: '/xep-hang/khach' },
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
    ...questions.map(({ number }) => `/cau-hoi/${number}`),
  ]),
];
