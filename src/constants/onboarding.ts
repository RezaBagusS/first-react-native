// src/constants/onboarding.ts

// Definisikan tipe untuk satu objek slide
export interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
}

const slides: OnboardingSlide[] = [ // Gunakan tipe yang sudah didefinisikan
  {
    id: '1',
    title: 'Atur Tujuan Keuanganmu',
    description: 'Buat misi untuk setiap impianmu, dari liburan hingga gadget baru.',
  },
  {
    id: '2',
    title: 'Lacak Progres Secara Visual',
    description: 'Lihat progres menabung dengan progress bar yang memotivasi.',
  },
  {
    id: '3',
    title: 'Capai Impianmu Lebih Cepat',
    description: 'Dapatkan insight cerdas untuk mengoptimalkan tabunganmu.',
  },
];

export default slides;