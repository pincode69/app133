import {
    ConverionItems,
    ConversionType,
    UnitType
} from "@/components/Types";

export const conversionTypes: { label: string, value: ConversionType }[] = [
  { label: 'Currency', value: 'currency' },
  { label: 'Length', value: 'length' },
  { label: 'Mass', value: 'mass' },
  { label: 'Temperature', value: 'temperature' },
  { label: 'Area', value: 'area' },
  { label: 'Discount', value: 'discount' },
];

export const ConverionItemsCONST: ConverionItems[] = [
    {
        convertionType: 'currency',
        items: [
            { sign: '$', shortDesc: 'USD', desc: 'US Dollar' },
            { sign: '€', shortDesc: 'EUR', desc: 'Euro' },
            { sign: '£', shortDesc: 'GBP', desc: 'Pound Sterling' },
            { sign: 'A$', shortDesc: 'AUD', desc: 'Australian Dollar' },
            { sign: 'Kč', shortDesc: 'CZK', desc: 'Czech Koruna' },
            { sign: 'C$', shortDesc: 'CAD', desc: 'Canadian Dollar' },
            { sign: 'zł', shortDesc: 'PLN', desc: 'Zloty' },
        ] as UnitType[],
    },
    {
        convertionType: 'length',
        items: [
            { sign: 'mm', shortDesc: 'Millimeter' },
            { sign: 'cm', shortDesc: 'Centimeter' },
            { sign: 'm', shortDesc: 'Meter' },
            { sign: 'km', shortDesc: 'Kilometer' },
            { sign: 'mi', shortDesc: 'Mile' },
        ] as UnitType[],
    },
    {
        convertionType: 'mass',
        items: [
            { sign: 'mg', shortDesc: 'Milligram' },
            { sign: 'g', shortDesc: 'Gram' },
            { sign: 'kg', shortDesc: 'Kilogram' },
            { sign: 'lb', shortDesc: 'Pound' },
            { sign: 'oz', shortDesc: 'Ounce' },
        ] as UnitType[],
    },
    {
        convertionType: 'temperature',
        items: [
            { sign: '°C', shortDesc: 'Celsius' },
            { sign: '°F', shortDesc: 'Fahrenheit' },
            { sign: 'K', shortDesc: 'Kelvin' },
            { sign: '°R', shortDesc: 'Rankine' },
            { sign: '°Ré', shortDesc: 'Réaumur' },
        ] as UnitType[],
    },
    {
        convertionType: 'area',
        items: [
            { sign: 'm2', shortDesc: 'Square Meter' },
            { sign: 'km2', shortDesc: 'Square Kilometer' },
            { sign: 'ha', shortDesc: 'Hectare' },
            { sign: 'ac', shortDesc: 'Acre' },
            { sign: 'mi2', shortDesc: 'Square Mile' },
        ] as UnitType[],
    },
    {
        convertionType: 'discount',
        items: [
            { sign: '5%', shortDesc: 'Low discount' },
            { sign: '10%', shortDesc: 'Standard discount' },
            { sign: '15%', shortDesc: 'Medium discount' },
            { sign: '20%', shortDesc: 'High discount' },
            { sign: '25%', shortDesc: 'Extra discount' },
        ] as UnitType[],
    }
];

export const conversionRates = {
    currency: {
        USD: { EUR: 0.85, GBP: 0.75, CAD: 1.35, JPY: 150 },
        EUR: { USD: 1.18, GBP: 0.88, CAD: 1.58, JPY: 165 },
        GBP: { USD: 1.33, EUR: 1.14, CAD: 1.80, JPY: 180 },
        CAD: { USD: 0.74, EUR: 0.63, GBP: 0.56, JPY: 110 },
        JPY: { USD: 0.0067, EUR: 0.0060, GBP: 0.0056, CAD: 0.0091 }
    },
    length: {
        Millimeter: { Centimeter: 0.1, Meter: 0.001 },
        Centimeter: { Millimeter: 10, Meter: 0.01, Kilometer: 0.00001 },
        Meter: { Millimeter: 1000, Centimeter: 100, Kilometer: 0.001, Mile: 0.000621 },
        Kilometer: { Meter: 1000, Mile: 0.621371 },
        Mile: { Kilometer: 1.60934, Meter: 1609.34 }
    },
    mass: {
        Milligram: { Gram: 0.001, Kilogram: 0.000001, Pound: 2.20462e-6, Ounce: 3.5274e-5 },
        Gram: { Milligram: 1000, Kilogram: 0.001, Pound: 0.00220462, Ounce: 0.035274 },
        Kilogram: { Milligram: 1e6, Gram: 1000, Pound: 2.20462, Ounce: 35.274 },
        Pound: { Milligram: 453592, Gram: 453.592, Kilogram: 0.453592, Ounce: 16 },
        Ounce: { Milligram: 28349.5, Gram: 28.3495, Kilogram: 0.0283495, Pound: 0.0625 }
    },
    temperature: {
    },
    area: {
        "Square Meter": { "Square Kilometer": 0.000001, Hectare: 0.0001, Acre: 0.000247105, "Square Mile": 3.861e-7 },
        "Square Kilometer": { "Square Meter": 1e6, Hectare: 100, Acre: 247.105, "Square Mile": 0.3861 },
        Hectare: { "Square Meter": 10000, "Square Kilometer": 0.01, Acre: 2.47105, "Square Mile": 0.003861 },
        Acre: { "Square Meter": 4046.86, "Square Kilometer": 0.00404686, Hectare: 0.404686, "Square Mile": 0.0015625 },
        "Square Mile": { "Square Meter": 2.59e6, "Square Kilometer": 2.59, Hectare: 259, Acre: 640 }
    },
    discount: {
        'Low discount': { 'Standard discount': 0.5, 'Medium discount': 0.3333, 'High discount': 0.25, 'Extra discount': 0.2 },
        'Standard discount': { 'Low discount': 2, 'Medium discount': 0.6667, 'High discount': 0.5, 'Extra discount': 0.4 },
        'Medium discount': { 'Low discount': 3, 'Standard discount': 1.5, 'High discount': 0.75, 'Extra discount': 0.6 },
        'High discount': { 'Low discount': 4, 'Standard discount': 2, 'Medium discount': 1.3333, 'Extra discount': 0.8 },
        'Extra discount': { 'Low discount': 5, 'Standard discount': 2.5, 'Medium discount': 1.6667, 'High discount': 1.25 }
    },
};
