export type ConversionType =
  | 'currency'
  | 'length'
  | 'mass'
  | 'temperature'
  | 'area'
  | 'discount';

export type pathCurrencyType =
  '/(tabs)/exchange-rate/USD'
  | '/(tabs)/exchange-rate/EUR'
  | '/(tabs)/exchange-rate/GBP'
  | '/(tabs)/exchange-rate/AUD'
  | '/(tabs)/exchange-rate/CZK'
  | '/(tabs)/exchange-rate/CAD'
  | '/(tabs)/exchange-rate/PLN';

export type UnitType = {
  sign: string;
  shortDesc: string;
  desc: string;
};

export type ConverionItems = {
    convertionType: ConversionType;
    items: UnitType[];
} 

export type ConverionHistoryItem = {
    type: ConversionType;
    item1: UnitType;
    item2: UnitType;
    value1: string;
    value2: string;
} 

