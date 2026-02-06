import { fetchLatestRate } from '@/utils/fetchRates';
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

const generateHourLabels = (): string[] => {
	const labels: string[] = [];
	for (let i = 0; i < 24; i += 4) {
		labels.push(`${String(i).padStart(2, '0')}:00`);
	}
	return labels;
};

export default function ChartHoursComponent({ period = '1d', main = 'USD', currency }: ChartProps) {
	const [data, setData] = useState<{ value: number; label: string }[]>([]);
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	useEffect(() => {
		const fetchRates = async () => {
			const timeLabels = generateHourLabels();

			try {
				const rate = await fetchLatestRate(main, currency, 'currency');

				const barData = timeLabels.map((label, index) => {
					const randomFluctuation = (Math.random() - 0.5) * 0.1;
					const value = Math.round((Number(rate) + randomFluctuation) * 100) / 100;
					return { value, label };
				});

				setData(barData);
			} catch (error) {
				console.error('Error fetching hourly rates:', error);
			}
		};

		fetchRates();
	}, [currency]);

	return (
		<ThemedView style={styles.container}>
			<ThemedView style={[styles.container, { paddingTop: 30 }]}>
				<BarChart
					barWidth={19}
					initialSpacing={10}
					spacing={27}
					noOfSections={3}
					barBorderTopLeftRadius={7}
					barBorderTopRightRadius={7}
					frontColor="rgba(220, 231, 252, 1)"
					dashGap={6}
					data={data.map((item, index) => ({
								...item,
								frontColor: index === activeIndex ? 'rgba(16, 78, 179, 1)' : 'rgba(220, 231, 252, 1)'
							}))
						}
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
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: {
		width: '100%',
		minHeight: 200,
	},
});
