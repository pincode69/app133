import ChartHoursComponent from '@/components/charts/ChartHoursComponent';
import ChartMonthComponent from '@/components/charts/ChartMonthComponent';
import ChartSixMonthComponent from '@/components/charts/ChartSixMonthComponent';
import ChartTwoWeekComponent from '@/components/charts/ChartTwoWeekComponent';
import ChartWeekComponent from '@/components/charts/ChartWeekComponent';
import ChartYearComponent from '@/components/charts/ChartYearComponent';
import HeaderComponent from '@/components/HeaderComponent';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ConverionItemsCONST } from '@/constants/Constants';
import { fetchLatestRate } from '@/utils/fetchRates';
import { format } from 'date-fns';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const formattedDate = format(new Date(), 'MMM d, yyyy');

export default function ExchangeRateItemScreen() {
    const { id, main } = useLocalSearchParams();

    const currency = ConverionItemsCONST.find((item) => (item.convertionType === 'currency'))?.items.find((item) => (item.shortDesc === id))
    const mainCurrency = ConverionItemsCONST.find((item) => (item.convertionType === 'currency'))?.items.find((item) => (item.shortDesc === main))

    const [latestRate, setLatestRate] = useState<number | null>(null);

    const [period, setPeriod] = useState<string>('1w');

    useEffect(() => {
        const loadLatestRate = async () => {
            const rate = await fetchLatestRate(main.toString(), id.toString(), 'currency');

            if (rate !== null) {
                setLatestRate(rate);
            }
        };

        loadLatestRate();
    }, [id]);

    const handlePeriod = (selectedPeriod: string) => {
        setPeriod(selectedPeriod);
    };

    const renderChart = () => {
	if (!mainCurrency || !currency) return null;

	const props = {
		period,
		main: mainCurrency.shortDesc,
		currency: currency.shortDesc,
	};

	switch (period) {
		case '24h':
			return <ChartHoursComponent {...props} />;
		case '1w':
			return <ChartWeekComponent {...props} />;
		case '2w':
			return <ChartTwoWeekComponent {...props} />;
		case '1m':
			return <ChartMonthComponent {...props} />;
		case '6m':
			return <ChartSixMonthComponent {...props} />;
		case '1y':
			return <ChartYearComponent {...props} />;
		default:
			return <ChartWeekComponent {...props} />;
	}
};


    if(!currency) {
        return (<ThemedText>Currency not found</ThemedText>)
    }

    return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container}>
                <HeaderComponent item={currency}></HeaderComponent>
                <ThemedView style={styles.info}>
                    <ThemedText type="defaultSemiBold" style={styles.infoText}>
                        {latestRate ? `1 ${mainCurrency?.shortDesc} = ${latestRate.toFixed(2)} ${currency.shortDesc}` : 'Loading...'}
                    </ThemedText>
                    <ThemedText style={styles.updatedDate}>
                        Currency rate for {formattedDate}
                    </ThemedText>
                </ThemedView>
                <ThemedText type="defaultSemiBold" style={styles.textHistory}>Currency rate history</ThemedText>
                <ThemedText style={styles.periodText}>Time period</ThemedText>
                <ThemedView style={styles.periods}>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === '24h' && styles.periodBtnActive]}
                        onPress={() => {handlePeriod('24h')}}
                    >
                        <ThemedText
                            type="defaultSemiBold"
                            style={[styles.pBtnText, period === '24h' && styles.pBtnTextActive]}
                        >24h</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === '1w' && styles.periodBtnActive]}
                        onPress={() => {handlePeriod('1w')}}
                    >
                        <ThemedText
                            type="defaultSemiBold"
                            style={[styles.pBtnText, period === '1w' && styles.pBtnTextActive]}
                        >1w</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === '2w' && styles.periodBtnActive]}
                        onPress={() => {handlePeriod('2w')}}
                    >
                        <ThemedText
                            type="defaultSemiBold"
                            style={[styles.pBtnText, period === '2w' && styles.pBtnTextActive]}
                        >2w</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === '1m' && styles.periodBtnActive]}
                        onPress={() => {handlePeriod('1m')}}
                    >
                        <ThemedText
                            type="defaultSemiBold"
                            style={[styles.pBtnText, period === '1m' && styles.pBtnTextActive]}
                        >1m</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === '6m' && styles.periodBtnActive]}
                        onPress={() => {handlePeriod('6m')}}
                    >
                        <ThemedText
                            type="defaultSemiBold"
                            style={[styles.pBtnText, period === '6m' && styles.pBtnTextActive]}
                        >6m</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodBtn, period === '1y' && styles.periodBtnActive]}
                        onPress={() => {handlePeriod('1y')}}
                    >
                        <ThemedText
                            type="defaultSemiBold"
                            style={[styles.pBtnText, period === '1y' && styles.pBtnTextActive]}
                        >1y</ThemedText>
                    </TouchableOpacity>
                </ThemedView>
                <ThemedView style={styles.chartBlock}>
                    {renderChart()}                
                </ThemedView>
			</SafeAreaView>
		</SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {    
        flex: 1,
		paddingHorizontal: 16,
		backgroundColor: '#FFF'
    },
	info: {
        marginTop: 16,
        marginBottom: 24,
        paddingVertical: 16,
        borderRadius: 18,
        backgroundColor: 'rgba(244, 246, 250, 1)',
        gap: 8
    },
    infoText: {
        fontSize: 18,
        textAlign: 'center',
    },
    updatedDate: {
        fontSize: 12,
		lineHeight: 24,
		color: 'rgba(156, 156, 156, 1)',
		textAlign: 'center',
    },

    textHistory: {
        fontSize: 12,
        color: 'rgba(24, 24, 24, 1)',
        marginBottom: 16,
        textAlign: 'left'
    },
    periodText: {
        fontSize: 14,
        marginBottom: 16,
    },
    periods: {
        backgroundColor: 'transparent',
        borderRadius: 12,
        flexDirection: 'row',
        gap: 2,
        marginBottom: 32
    },
    periodBtn: {
        paddingVertical: 8.5,
        backgroundColor: 'rgba(244, 246, 250, 1)',
        flex: 1,
        borderColor: 'transparent',
        borderWidth: 1,
        borderRadius: 12
    },
    periodBtnActive: {
        borderColor: 'rgba(16, 78, 179, 1)',
    },
    pBtnText: {
        textAlign: 'center'
    },
    pBtnTextActive: {
        color: 'rgba(16, 78, 179, 1)'
    },

    chartBlock: {

    }
});
