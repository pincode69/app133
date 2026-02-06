import { fetchRatesForWeekFromAPI } from '@/utils/fetchRates';
import {
	addDays,
	format,
	isWeekend,
	set,
	subMonths,
} from 'date-fns';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { ThemedText } from '../ThemedText';
import { ThemedView } from '../ThemedView';
import { TriangleIcon } from '../icons/TriangleIcon';

type ChartProps = {
	period?: string;
	main?: string;
	currency: string;
};

type DataItem = { value: number; label: string };

const getNextWeekday = (date: Date): Date => {
	let d = date;
	while (isWeekend(d)) {
		d = addDays(d, 1);
	}
	return d;
};

const generateYearMonthDates = (): string[] => {
	const today = new Date();
	const dates: string[] = [];

	for (let i = 11; i >= 0; i--) {
		let firstDay = set(subMonths(today, i), { date: 1 });
		firstDay = getNextWeekday(firstDay);
		dates.push(format(firstDay, 'yyyy-MM-dd'));
	}

	return dates;
};

const generateStartEndDates = (dates: string[]): string => {
	return `${dates[0]}..${dates[dates.length - 1]}`;
};

export default function ChartYearComponent({ period = '1y', main = 'USD', currency }: ChartProps) {
	const [data, setData] = useState<{ value: number; label: string }[]>([]);
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	useEffect(() => {
		const fetchRates = async () => {
			const monthDates = generateYearMonthDates();
			const startEnd = generateStartEndDates(monthDates);

			try {
				const rs = await fetchRatesForWeekFromAPI(startEnd, main, currency);

				let lastKnownRate = 0;

				const barData = monthDates.map(dateStr => {
					const rateObj = rs[dateStr];
					let value = lastKnownRate;

					if (rateObj) {
						value = Object.values(rateObj)[0];
						lastKnownRate = value;
					}

					value = Math.round(value * 100) / 100;
					const label = format(new Date(dateStr), 'MMM'); // Jan, Feb, etc.

					return { value, label };
				});

				setData(barData);
			} catch (error) {
				console.error('Error fetching yearly rates:', error);
			}
		};

		fetchRates();
	}, [currency]);

	return (
		<ThemedView style={styles.container}>
			<BarChart
				barWidth={14}
				initialSpacing={10}
				spacing={10}
				noOfSections={3}
				barBorderTopLeftRadius={7}
				barBorderTopRightRadius={7}
				frontColor="rgba(220, 231, 252, 1)"
				data={data.map((item, index) => ({
						...item,
						frontColor: index === activeIndex ? 'rgba(16, 78, 179, 1)' : 'rgba(220, 231, 252, 1)'
					}))}
				yAxisLabelWidth={40}
				yAxisTextStyle={{ fontSize: 12 }}
				xAxisLabelTextStyle={{ fontSize: 10 }}
				xAxisColor={'rgba(229, 229, 239, 1)'}
				yAxisThickness={0}
				xAxisThickness={1}
				onPress={(item: DataItem, index: number) => setActiveIndex(index)}
				renderTooltip={(item: DataItem, index: number) => {
					return (
					<View
						style={{
							marginBottom: 4,
							marginLeft: -17,
							backgroundColor: '#104eb3',
							paddingHorizontal: 6,
							paddingVertical: 0,
							borderRadius: 4,
							position: 'relative',
							width: 50
						}}>
						<ThemedText style={{color: '#FFF', textAlign: 'center'}}>{item.value}</ThemedText>
						<ThemedView style={{position: 'absolute', bottom: -6, left: 18, backgroundColor: 'transparent'}}>
							<TriangleIcon></TriangleIcon>
						</ThemedView>
					</View>
					);
				}}
			/>
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: {
		width: '100%',
		minHeight: 220,
	},
});
