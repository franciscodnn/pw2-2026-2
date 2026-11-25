'use client';

import { useRouter } from 'next/navigation';
import { InvestmentForm, InvestmentFormData } from '@/app/components/InvestmentForm';
// import { useInvestmentContext } from '@/app/_context/InvestmentContext';
import { useInvestmentContext } from '@/app/_context/InvestmentContext';

export default function FormPage() {
  const router = useRouter();
  const { addInvestment } = useInvestmentContext();

  async function handleSubmit(data: InvestmentFormData) {
    await addInvestment(data);
    router.push('/');
  }

  return (
    <div className="flex justify-center pb-8">
      <InvestmentForm onSubmit={handleSubmit} onCancel={() => router.push('/')} />
    </div>
  );
}
