import { ConversionType } from '@/components/Types';
import { conversionRates } from '@/constants/Constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'latestRates';

const getTodayDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

type CachedData = {
  date: string;
  rates: Record<string, Record<string, number>>;
};

const getStaticConversionRate = (
  from: string,
  to: string,
  type: ConversionType
): number | null => {
  const ratesForType = conversionRates[type as keyof typeof conversionRates] as Record<string, Record<string, number>>;

  if (!ratesForType) return null;

  const direct = ratesForType[from]?.[to];
  if (direct !== undefined) return direct;

  const reverse = ratesForType[to]?.[from];
  if (reverse !== undefined && reverse !== 0) return 1 / reverse;

  return null;
};

const getCachedCurrencyRate = async (
  from: string,
  to: string
): Promise<number | null> => {
  const today = getTodayDate();
  const cachedString = await AsyncStorage.getItem(STORAGE_KEY);
  const cached: CachedData | null = cachedString ? JSON.parse(cachedString) : null;

  if (cached?.date === today && cached.rates?.[from]?.[to]) {
    return cached.rates[from][to];
  }

  return null;
};

const fetchCurrencyRateFromAPI = async (
  from: string,
  to: string
): Promise<number | null> => {
  try {
    const response = await fetch(`https://api.frankfurter.app/latest?from=${from}&to=${to}`);
    const data = await response.json();

    if (!data?.rates?.[to]) return null;

    return data.rates[to];
  } catch {
    return null;
  }
};

const cacheCurrencyRate = async (
  from: string,
  to: string,
  rate: number
): Promise<void> => {
  const today = getTodayDate();
  const cachedString = await AsyncStorage.getItem(STORAGE_KEY);
  const cached: CachedData | null = cachedString ? JSON.parse(cachedString) : null;

  const updatedRates = {
    ...(cached?.rates || {}),
    [from]: {
      ...(cached?.rates?.[from] || {}),
      [to]: rate,
    },
  };

  const newCache: CachedData = {
    date: today,
    rates: updatedRates,
  };

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCache));
};

export const fetchRatesFromAPI = async (base: string, symbols: string[]): Promise<Record<string, number>> => {
  try {
    const url = `https://api.frankfurter.dev/v1/latest?base=${base}&symbols=${symbols.join(',')}`;

    const response = await fetch(url);

    const data = await response.json();

    return data.rates || {};
  } catch (error: any) {
    console.error('Error fetching rates:', error.message || error);
    return {};
  }
};

export const fetchRatesForWeekFromAPI = async (dates: string, base: string, symbol: string): Promise<Record<string, number>> => {
  try {
    const url = `https://api.frankfurter.dev/v1/${dates}?base=${base}&symbols=${symbol}`;

    const response = await fetch(url);

    const data = await response.json();

    return data.rates || {};
  } catch (error: any) {
    console.error('Error fetching rates:', error.message || error);
    return {};
  }
};

export const fetchLatestRate = async (
  from: string,
  to: string,
  type: ConversionType
): Promise<number | null> => {
  if (type !== 'currency') {
    return getStaticConversionRate(from, to, type);
  }

  try {
    const cachedRate = await getCachedCurrencyRate(from, to);
    if (cachedRate !== null) return cachedRate;

    const apiRate = await fetchCurrencyRateFromAPI(from, to);
    if (apiRate !== null) {
      await cacheCurrencyRate(from, to, apiRate);
      return apiRate;
    }

    const fallbackRate = await getCachedCurrencyRate(from, to);
    return fallbackRate ?? null;
  } catch {
    return null;
  }
};
