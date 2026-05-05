import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Loading from '@/components/Loading'; // تأكد من وجود هذا المكون

const HeroSection = dynamic(() => import('@/components/store/HeroSection'), { ssr: false });
const FeatureSection = dynamic(() => import('@/components/store/FeatureSection'), { ssr: false });
const ProductsSection = dynamic(() => import('@/components/store/ProductsSection'), { ssr: false });
const CallToActionSection = dynamic(() => import('@/components/store/CallToActionSection'), { ssr: false });

export const metadata = {
  title: 'متجر سماعات Adidas-style | استمع بجودة عالية',
  description: 'اكتشف مجموعتنا الحصرية من سماعات الرأس Adidas-style. تصميم أنيق وأداء صوتي لا مثيل له. تسوق الآن!',
};

export default function StorePage() {
  return (
    <main>
      <Suspense fallback={<Loading />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <FeatureSection />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <ProductsSection />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <CallToActionSection />
      </Suspense>
    </main>
  );
}
