import { ConversionType } from "@/components/Types";
import { conversionRates } from "@/constants/Constants";

type ConvertFnParams = {
  type: ConversionType;
  from: string;
  to: string;
  value: number;
};

export const convertValue = ({ type, from, to, value }: ConvertFnParams): number | string => {
  if (type === 'temperature') {
    if (from === '°C' && to === '°F') return (value * 9) / 5 + 32;
    if (from === '°F' && to === '°C') return ((value - 32) * 5) / 9;
    if (from === '°C' && to === 'K') return value + 273.15;
    if (from === 'K' && to === '°C') return value - 273.15;
    return 'Not supported';
  }

  if (type === 'discount') {
    const percent = parseFloat(from.replace('%', ''));
    return (value * (1 - percent / 100)).toFixed(2);
  }

  const rates = (conversionRates as any)[type];
  if (!rates || !rates[from] || !rates[from][to]) return 'N/A';

  return (value * rates[from][to]).toFixed(2);
};
