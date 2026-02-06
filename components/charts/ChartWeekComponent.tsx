import { fetchRatesForWeekFromAPI } from '@/utils/fetchRates';
import {
	format,
	isFriday,
	isMonday,
	isThursday,
	isTuesday,
	isWednesday,
	subDays,
} from 'date-fns';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { ThemedText } from '../ThemedText';
import { ThemedView } from '../ThemedView';
import { TriangleIcon } from '../icons/TriangleIcon';

type ChartProps = {
	period?: string;
	main?: string;
	currency: string;
};

type DataItem = { value: number; label: string };

const isWeekday = (date: Date): boolean => {
	return (
		isMonday(date) ||
		isTuesday(date) ||
		isWednesday(date) ||
		isThursday(date) ||
		isFriday(date)
	);
};

const generateLastFiveWeekdays = (): string[] => {
	const result: string[] = [];
	let offset = 0;

	while (result.length < 5) {
		const date = subDays(new Date(), offset);
		if (isWeekday(date)) {
			result.unshift(format(date, 'yyyy-MM-dd'));
		}
		offset += 1;
	}

	return result;
};

const getRange = (dates: string[]): string => {
	return `${dates[0]}..${dates[dates.length - 1]}`;
};

export default function ChartWeekComponent({ period = '1w', main = 'USD', currency }: ChartProps) {
	const [data, setData] = useState<{ value: number; label: string }[]>([]);
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	useEffect(() => {
		const fetchRates = async () => {
			const dates = generateLastFiveWeekdays();
			const range = getRange(dates);

			try {
				const rates = await fetchRatesForWeekFromAPI(range, main, currency);
				let lastRate = 0;

				const chartData = dates.map(dateStr => {
					const rateObj = rates[dateStr];
					let value = lastRate;

					if (rateObj) {
						value = Object.values(rateObj)[0];
						lastRate = value;
					}

					value = Math.round(value * 100) / 100;
					const label = format(new Date(dateStr), 'dd.MM');

					return { value, label };
				});

				setData(chartData);
			} catch (error) {
				console.error('Error fetching weekly rates:', error);
			}
		};

		fetchRates();
	}, [currency]);

	return (
		<ThemedView style={styles.container}>
			<BarChart
				barWidth={19}
				initialSpacing={10}
				spacing={30}
				noOfSections={3}
				barBorderTopLeftRadius={7}
				barBorderTopRightRadius={7}
				frontColor="rgba(220, 231, 252, 1)"
				data={data.map((item, index) => ({
						...item,
						frontColor: index === activeIndex ? 'rgba(16, 78, 179, 1)' : 'rgba(220, 231, 252, 1)'
					}))}
				yAxisLabelWidth={50}
				yAxisTextStyle={{ fontSize: 12 }}
				xAxisLabelTextStyle={{ fontSize: 12 }}
				xAxisColor={'rgba(229, 229, 239, 1)'}
				yAxisThickness={0}
				xAxisThickness={1}
				onPress={(item: DataItem, index: number) => setActiveIndex(index)}
				renderTooltip={(item: DataItem, index: number) => {
					return (
					<View
						style={{
							marginBottom: 4,
							marginLeft: -15,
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
		minHeight: 200,
	},
});
