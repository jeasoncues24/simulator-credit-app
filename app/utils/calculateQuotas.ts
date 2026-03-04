import { QuotaOption } from "../interfaces/quota.interface";


export const calculateQuotas = (amount: number, interestRate: number): QuotaOption[] => {
  const quotas = [30, 60, 90, 120];

  return quotas.map((days) => {
    const total = amount + amount * interestRate * (days / 30);
    return { days, total };
  });
};
