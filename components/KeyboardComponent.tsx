import { convertValue } from '@/utils/convertValue';
import { saveToHistory } from '@/utils/StorageProcess';
import { evaluate } from 'mathjs';
import { useState } from 'react';
import {
	StyleSheet,
	TouchableOpacity
} from "react-native";
import { ThemedText } from "./ThemedText";
import { ThemedView } from "./ThemedView";
import { ConversionType, UnitType } from './Types';

type Props = {
	inputValue: string;
	setInputValue: React.Dispatch<React.SetStateAction<string>>;
	setResultValue: React.Dispatch<React.SetStateAction<string>>;
	selectedConversionType: ConversionType;
	fromUnit: UnitType;
	toUnit: UnitType;
};

export default function KeyboardComponent({ inputValue, setInputValue, setResultValue, selectedConversionType, fromUnit, toUnit }: Props) {
	
	const allowedOperators = ['+', '-'];
	const [res, setRes] = useState('')
	
	const handlePress = (val: string) => {
		if (val === 'c') {
			setInputValue('');
			setResultValue(String(''));

			saveToHistory(selectedConversionType, fromUnit, toUnit, inputValue, res)

			return;
		}

		if (val === '=') {
			try {
				const numericValue = evaluate(inputValue);
				const result = convertValue({
					type: selectedConversionType,
					from: fromUnit.shortDesc,
					to: toUnit.shortDesc,
					value: numericValue
				});
				setResultValue(String(result));
				setRes(String(result))
			} catch (err) {
				setInputValue('');
				setResultValue(String(''));
				setRes(String(''))
			}
			return;
		}

		setInputValue(prev => {
			const lastChar = prev.slice(-1);
			const lastIsOperator = allowedOperators.includes(lastChar);

			if (allowedOperators.includes(val)) {
				if (lastIsOperator || prev === '') return prev;
			}

			if (val === '.') {
				const parts = prev.split(/[\+\-]/);
				const lastNumber = parts[parts.length - 1];
				if (lastNumber.includes('.')) return prev;
			}

			const allValue = inputValue + val;

			if(!/\+|\-/.test(allValue.at(-1) || '')) {
				const numericValue = evaluate(allValue);
				const result = convertValue({
					type: selectedConversionType,
					from: fromUnit.shortDesc,
					to: toUnit.shortDesc,
					value: numericValue
				});
				setResultValue(String(result));
				setRes(String(result))
			}

			if (!/\d|\+|\-|\./.test(val)) return prev;

			return prev + val;
		});
	};


	return (
		<ThemedView style={styles.container}>

			<ThemedView style={styles.row}>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('1')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>1</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('2')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>2</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('3')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>3</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnWhite]} onPress={() => handlePress('c')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextBlue]}>c</ThemedText>
				</TouchableOpacity>
			</ThemedView>

			<ThemedView style={styles.row}>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('4')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>4</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('5')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>5</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('6')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>6</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnWhite]} onPress={() => handlePress('-')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextBlue]}>-</ThemedText>
				</TouchableOpacity>
			</ThemedView>

			<ThemedView style={styles.row}>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('7')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>7</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('8')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>8</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('9')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>9</ThemedText>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.btnWhite]} onPress={() => handlePress('+')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextBlue]}>+</ThemedText>
				</TouchableOpacity>
			</ThemedView>

			<ThemedView style={styles.row}>
				<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('0')}>
					<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>0</ThemedText>
				</TouchableOpacity>
				<ThemedView style={styles.coverLastBtns}>
					<TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={() => handlePress('.')}>
						<ThemedText type="title" style={[styles.btnText, styles.btnTextWhite]}>.</ThemedText>
					</TouchableOpacity>
					<TouchableOpacity style={[styles.btn, styles.btnWhite]} onPress={() => handlePress('=')}>
						<ThemedText type="title" style={[styles.btnText, styles.btnTextBlue]}>=</ThemedText>
					</TouchableOpacity>
				</ThemedView>
				
			</ThemedView>
		</ThemedView>
	)
}

const styles = StyleSheet.create({
    container: {
		paddingHorizontal: 16,
		backgroundColor: 'rgba(16, 78, 179, 1)',
		borderRadius: 24,
		paddingTop: 16,
		paddingBottom: 16,
		width: '100%',
		gap: 4,
    },
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 4,
		backgroundColor: 'transparent'
	},
	coverLastBtns: {
		flex: 1,
		backgroundColor: 'transparent',
		flexDirection: 'row',
		gap: 4
	},
	btn: {
		flex: 1,
		height: 64,
		borderRadius: 24,
		justifyContent: 'center',
	},
	btnWhite: {
		backgroundColor: '#FFF',
	},
	btnBlue: {
		backgroundColor: '#3975d6'
	},
	btnText: {
		textAlign: 'center',
		fontSize: 32
	},
	btnTextWhite: {
		color: '#FFF'
	},
	btnTextBlue: {
		color: 'rgba(57, 117, 214, 1)'
	}
})
