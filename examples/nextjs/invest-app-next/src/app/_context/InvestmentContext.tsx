'use client';

import React, { createContext, useState, use, useEffect } from 'react';
import { InvestmentCardModel, investments as initialInvestments } from '@/data/data';
import { loadAll, post } from '@/services/storage_supabase';

export interface InvestmentCardContext {
    investments: InvestmentCardModel[];
    setInvestments: (investments: InvestmentCardModel[]) => void;
    addInvestment: (data: Omit<InvestmentCardModel, 'id'>) => Promise<void>;
};

const InvestmentContext = createContext<InvestmentCardContext | null>(null);

export function InvestmentProvider( { children } : { children: React.ReactNode}) {
    const [investments, setInvestments] = useState<InvestmentCardModel[]>([]);

    useEffect(
        () => {
            // setInvestments(initialInvestments);

            const fetchInvestments = async () => {
                const loadedInvestments = await loadAll();
                if (loadedInvestments) {
                    setInvestments(loadedInvestments);
                }

                console.log('carga realizada pelo supabase!');
            };

            fetchInvestments();
        }, []);

    async function addInvestment(data: Omit<InvestmentCardModel, 'id'>) {
        const created = await post(data);
        if (created) {
            setInvestments((prev) => [...prev, created]);
        }
    }

    return(
        <InvestmentContext value={ { investments, setInvestments, addInvestment } }>
            { children }
        </InvestmentContext>
    );
}

export function useInvestmentContext() {
    const context = use(InvestmentContext);
    if (!context) {
        throw new Error('useInvestmentContext must be used within a InvestmentProvider');
    }
    return context; // { investments, setInvestments }
}