import { Header } from '@/components/organisms/Header';
import { Portfolio } from '@/components/pages/Portfolio';

export default function Home() {
  return (
    <>
      <Header />
      <div className='portfolio-container pb-14'>
        <Portfolio />
      </div>
    </>
  );
}
