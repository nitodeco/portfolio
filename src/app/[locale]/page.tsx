import { Header } from '@/components/organisms/Header';
import { Portfolio } from '@/components/pages/Portfolio';

export default function Home() {
  return (
    <div className='mx-auto w-[90%] max-w-[890px] pt-4 pb-14 sm:w-[86%] sm:pt-5'>
      <Header />
      <Portfolio />
    </div>
  );
}
