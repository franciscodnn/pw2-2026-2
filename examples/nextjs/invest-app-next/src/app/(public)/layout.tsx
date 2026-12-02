import { Icon } from "@iconify/react";

import { HiddenValueProvider } from "../_context/HiddenValueContext";
import { InvestmentProvider } from "../_context/InvestmentContext";
import { AuthGuard } from "../components/AuthGuard";
import { UserName } from "../components/UserName";

// export const instant = false;

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  // AuthGuard por fora: o InvestmentProvider só monta (e busca os dados)
  // depois que existe um usuário logado.
  return (
    <AuthGuard>
    <InvestmentProvider>
    <HiddenValueProvider>
     { 
     /* A partir daqui, qualquer componente renderizado
       como descendente, conseguirá acessar o Contexto */
    }
      <div className="container lg:max-w-screen-lg mx-auto">
      <header className="relative">
          <h1 className="text-center text-2xl my-12 font-bold">Investimentos</h1>
          <div className="absolute right-0 top-1/2 -translate-y-1/2">
            <UserName />
          </div>
        </header>
        {children}
      </div>
    </HiddenValueProvider>
    </InvestmentProvider>
    </AuthGuard>
  );
}