import { ChangeIcon } from '@/components/icons/ChangeIcon';
import { SettingsIcon } from '@/components/icons/SettingsIcon';
import KeyboardComponent from '@/components/KeyboardComponent';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ConversionType, UnitType } from '@/components/Types';
import { ConverionItemsCONST, conversionTypes } from '@/constants/Constants';
import { fetchLatestRate } from '@/utils/fetchRates';
import { Picker } from '@react-native-picker/picker';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import {
	Platform,
	Pressable,
	StyleSheet,
	TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const formattedDate = format(new Date(), 'MMM d, yyyy');

export default function HomeScreen() {
	const [isMenuVisible, setMenuVisible] = useState(false);
	const [selectedConversionType, setSelectedConversionType] = useState<ConversionType>('currency');
	const [inputValue, setInputValue] = useState('');
	const [resultValue, setResultValue] = useState('');
	const [isFromUnitSelectVisible, setFromUnitSelectVisible] = useState(false);
	const [isToUnitSelectVisible, setToUnitSelectVisible] = useState(false);
	const [fromUnit, setFromUnit] = useState<UnitType>({
		sign: '$',
		shortDesc: 'USD',
		desc: 'US Dollar'
	});

	const [toUnit, setToUnit] = useState<UnitType>({
		sign: '€',
		shortDesc: 'EUR',
		desc: 'Euro'
	});

	const [isLoading, setIsLoading] = useState(false);
	const [errorMessage, setErrorMessage] = useState('');
	const insets = useSafeAreaInsets();

	const currentUnits = ConverionItemsCONST.find(item => item.convertionType === selectedConversionType)?.items || [];
	const [latestRate, setLatestRate] = useState<number | null>(null);


	const handleTypeSelect = (type: ConversionType) => {
		setSelectedConversionType(type);
		setMenuVisible(false);

		const newUnits = ConverionItemsCONST.find(item => item.convertionType === type)?.items || [];

		if (newUnits.length >= 2) {
			setFromUnit(newUnits[0]);
			setToUnit(newUnits[1]);
			setInputValue('');
			setResultValue('');
		}
	};

	
	useEffect(() => {
		const loadLatestRate = async () => {
			setIsLoading(true);
			setErrorMessage('');
			const rate = await fetchLatestRate(fromUnit.shortDesc, toUnit.shortDesc, selectedConversionType);

			if (rate !== null) {
				setLatestRate(rate);
			} else {
				setErrorMessage("Couldn't fetch rate");
			}
			setIsLoading(false);
		};

		loadLatestRate();
	}, [fromUnit, toUnit, selectedConversionType]);

	useEffect(() => {
		if (inputValue && latestRate !== null) {
			const result = Number(inputValue) * latestRate;
			setResultValue(result.toFixed(2));
		} else {
			setResultValue('');
		}
	}, [inputValue, latestRate]);
	
  	return (
		<SafeAreaProvider style={styles.container}>
			<SafeAreaView style={styles.safeContainer}>
				<ThemedView>
					<ThemedView style={styles.header}>
						<ThemedText type="subtitle">Convert</ThemedText>
						<TouchableOpacity
							style={[styles.settingsCover, isMenuVisible && styles.settingsCoverActive]}
							onPress={() => setMenuVisible(true)}
						>
							<SettingsIcon color={isMenuVisible ? "#FFF" : "#104EB3"}/>
						</TouchableOpacity>
					
						{isMenuVisible && (
							<ThemedView style={styles.dropdownMenu}>
								{conversionTypes.map((item, index) => {
									const isSelected = item.value === selectedConversionType;

									return (
										<Pressable
											key={item.value}
											style={[
												styles.dropdownItem,
												isSelected && styles.dropdownItemSelected,
												index === 0 && styles.firstItem,
												index === conversionTypes.length - 1 && styles.lastItem
											]}
											onPress={() => handleTypeSelect(item.value)}
										>
											<ThemedText style={[
												styles.dropdownText,
												isSelected && styles.dropdownTextSelected
											]}>{item.label}</ThemedText>
										</Pressable>
									)
								})}
							</ThemedView>
						)}
					</ThemedView>

					<ThemedView style={styles.body}>
						<TouchableOpacity
							style={styles.change}
							onPress={() => {
								const newFrom = toUnit;
								const newTo = fromUnit;
								const newInput = resultValue;
								const newResult = inputValue;

								setFromUnit(newFrom);
								setToUnit(newTo);
								setInputValue(newInput);
								setResultValue(newResult);
							}}
						>
							<ChangeIcon />
						</TouchableOpacity>
					
						<ThemedView style={styles.row}>
							<TouchableOpacity style={styles.btnLight} onPress={() => setFromUnitSelectVisible(true)}>
								<ThemedText type="title" style={styles.btnLightText}>{fromUnit.sign}</ThemedText>
							</TouchableOpacity>
							<ThemedView style={styles.inputCover}>
								<ThemedText style={styles.inputLight}>
									{inputValue || '0'}
								</ThemedText>
								<ThemedText style={styles.from}>from</ThemedText>
							</ThemedView>
							
						</ThemedView>
						<ThemedView style={styles.row}>
							<TouchableOpacity style={styles.btnDark} onPress={() => setToUnitSelectVisible(true)}>
								<ThemedText type="title" style={styles.btnDarkText}>{toUnit.sign}</ThemedText>
							</TouchableOpacity>
							<ThemedView style={styles.inputCover}>
								<ThemedText style={styles.inputDark}>{resultValue}</ThemedText>
								<ThemedText style={styles.to}>to</ThemedText>
							</ThemedView>
						</ThemedView>
						<ThemedText style={styles.updatedDate}>
							Currency rate for {formattedDate}
						</ThemedText>

					</ThemedView>
				</ThemedView>
				
				
				
			</SafeAreaView>


			{!isFromUnitSelectVisible && !isToUnitSelectVisible && (
				<ThemedView style={[
					styles.keyboard,
					{ paddingBottom: insets.top },
					Platform.OS === 'ios'
						? { marginBottom: 21 }
						: { marginBottom: 0 }
					]}>
					<KeyboardComponent
						inputValue={inputValue}
						setInputValue={setInputValue}
						setResultValue={setResultValue}
						selectedConversionType={selectedConversionType}
						fromUnit={fromUnit}
						toUnit={toUnit}
					/>
				</ThemedView>
			)}
			

			{isFromUnitSelectVisible && (
				<Picker
					selectedValue={fromUnit.shortDesc}
					onValueChange={async (value) => {
						if (value === toUnit.shortDesc) return;

						const unit = currentUnits.find(u => u.shortDesc === value);

						if (unit) {
							setFromUnit(unit);
							setInputValue("");
							setResultValue("");
						}
						setFromUnitSelectVisible(false);
					}}
					style={styles.picker}
				>
					{currentUnits
						.map(unit => (
							<Picker.Item
								key={unit.shortDesc}
								label={`${unit.sign} ${unit.shortDesc}`}
								value={unit.shortDesc}
								enabled={unit.shortDesc !== toUnit.shortDesc}
								color={unit.shortDesc !== toUnit.shortDesc ? 'black' : 'gray'}
								style={styles.pickerItem}
							/>
						)
					)}
				</Picker>
			)}
			{isToUnitSelectVisible && (
				<Picker
					selectedValue={toUnit.shortDesc}
					onValueChange={async (value) => {
						if (value === fromUnit.shortDesc) return;

						const unit = currentUnits.find(u => u.shortDesc === value);

						if (unit) {
							setToUnit(unit);
							setInputValue("");
							setResultValue("");
						}
						setToUnitSelectVisible(false);
					}}
					style={styles.picker}
				>
					{currentUnits
						.map(unit => (
							<Picker.Item
								key={unit.shortDesc}
								label={`${unit.sign} ${unit.shortDesc}`}
								value={unit.shortDesc}
								enabled={unit.shortDesc !== fromUnit.shortDesc}
								color={unit.shortDesc !== fromUnit.shortDesc ? 'black' : 'gray'}
								style={styles.pickerItem}
							/>
						)
					)}
				</Picker>
			)}
			
  		</SafeAreaProvider>
  	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: '#FFF',
		flex: 1,
	},
	safeContainer: {
		flex: 1,
		paddingHorizontal: 16,
		justifyContent: 'space-between'
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: 16,
		zIndex: 100
	},
	settingsCover: {
		backgroundColor: 'rgba(244, 246, 250, 1)',
		paddingHorizontal: 20,
		paddingVertical: 16,
		borderRadius: 12
	},
	settingsCoverActive: {
		backgroundColor: 'rgba(16, 78, 179, 1)',
	},
	dropdownMenu: {
		position: 'absolute',
		top: 50,
		right: 0,
		backgroundColor: '#fff',
		borderRadius: 16,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.15,
		shadowRadius: 4,
		elevation: 5,
		zIndex: 1000,
	},
	dropdownItem: {
		paddingHorizontal: 16,
		paddingVertical: 8,
		backgroundColor: '#f4f7fb'
	},
	dropdownText: {
		fontSize: 14,
		lineHeight: 22,
		color: 'rgba(24, 24, 24, 1)',
	},
	dropdownItemSelected: {
		backgroundColor: 'rgba(16, 78, 179, 1)',
	},
	dropdownTextSelected: {
		color: '#fff',
		fontWeight: 'bold',
	},
	firstItem: {
		borderTopLeftRadius: 16,
		borderTopRightRadius: 16,
	},
	lastItem: {
		borderBottomLeftRadius: 16,
		borderBottomRightRadius: 16,
	},

	keyboard: {
	},
	body: {
		gap: 4,
		position: 'relative'
	},
	change: {
		position: 'absolute',
		top: 65,
		left: 65,
		backgroundColor: 'rgba(16, 78, 179, 1)',
		borderWidth: 4,
		borderColor: 'rgba(255, 255, 255, 1)',
		width: 40,
		height: 40,
		zIndex: 1,
		borderRadius: 20,
		justifyContent: 'center',
		alignItems: 'center'
	},
	inputCover: {
		position: 'relative',
		flex: 1,
	},
	inputLight: {
		color: 'rgba(24, 24, 24, 1)',
		borderRadius: 18,
		borderWidth: 1,
		borderColor: 'rgba(16, 78, 179, 1)',
		backgroundColor: '#f4f7fb',
		paddingVertical: 25,
		paddingRight: 16,
		paddingLeft: 44, 
		flex: 1,
		fontSize: 24,
		lineHeight: 30,
		textAlign: 'right',
	},
	inputDark: {
		color: '#FFF',
		borderRadius: 18,
		borderWidth: 1,
		borderColor: 'rgba(16, 78, 179, 1)',
		backgroundColor: 'rgba(16, 78, 179, 1)',
		paddingVertical: 25,
		paddingRight: 16,
		paddingLeft: 44, 
		flex: 1,
		fontSize: 24,
		textAlign: 'right'
	},
	from: {
		position: 'absolute',
		top: 29,
		left: 16,
		color: 'rgba(156, 156, 156, 1)',
		fontSize: 12,
		lineHeight: 24
	},
	to: {
		color: 'rgba(215, 215, 215, 1)',
		position: 'absolute',
		top: 29,
		left: 16,
		fontSize: 12,
		lineHeight: 24
	},
	row: {
		flexDirection: 'row',
		gap: 4
	},
	btnLight: {
		backgroundColor: 'rgba(244, 246, 250, 1)',
		paddingVertical: 25,
		paddingHorizontal: 16,
		borderRadius: 20,
		width: 82,
		height: 82,
		justifyContent: 'center'
	},
	btnLightText: {
		color: 'rgba(24, 24, 24, 1)',
		textAlign: 'center',
		fontSize: 24
	},
	btnDark: {
		backgroundColor: 'rgba(16, 78, 179, 1)',
		paddingVertical: 25,
		paddingHorizontal: 16,
		borderRadius: 20,
		width: 82,
		height: 82,
		justifyContent: 'center'
	},
	btnDarkText: {
		color: '#FFF',
		textAlign: 'center',
		fontSize: 24
	},
	updatedDate: {
		fontSize: 12,
		lineHeight: 24,
		color: 'rgba(156, 156, 156, 1)',
		textAlign: 'right',
		marginBottom: 24
	},
	picker: {
		backgroundColor: '#FFF',
		zIndex: 100
	},
	pickerItem: {
		backgroundColor: 'rgba(244, 246, 250, 1)'
	}
});
