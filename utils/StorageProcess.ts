import { ConverionHistoryItem, ConversionType, UnitType } from '@/components/Types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = 'history';

export const getHistory = async (): Promise<ConverionHistoryItem[]> => {
  try {
    const json = await AsyncStorage.getItem(HISTORY_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
};

export const saveToHistory = async (type: ConversionType, item1: UnitType, item2: UnitType, value1: string, value2: string): Promise<void> => {
  try {
    const existing = await getHistory();
    const newItem: ConverionHistoryItem = {
        type: type,
        item1: item1,
        item2: item2,
        value1: value1,
        value2: value2,
    };
    const updated = [newItem, ...existing];
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving to history:', error);
  }
};

export const clearHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing history:', error);
  }
};

