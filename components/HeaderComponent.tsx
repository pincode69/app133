
import { useRouter } from 'expo-router';
import {
	StyleSheet,
	TouchableOpacity
} from "react-native";
import { ChevronRightIcon } from "./icons/ChevronRightIcon";
import { ThemedText } from "./ThemedText";
import { UnitType } from "./Types";

export default function HeaderComponent({item}: {item: UnitType}) {
	const router = useRouter();
	return (
		<TouchableOpacity style={styles.container} onPress={() => router.push('/(tabs)/exchange-rate/')}>
			<ChevronRightIcon isLeft={true}></ChevronRightIcon>
			<ThemedText type="defaultSemiBold" style={styles.text}>{item.shortDesc} - {item.desc}</ThemedText>
		</TouchableOpacity>
	)
}

const styles = StyleSheet.create({
    container: {
		flexDirection: 'row',
		gap: 12,
		alignItems: 'center',
		paddingHorizontal: 16
    },
	text: {
		fontSize: 16,
		lineHeight: 19
	}
})
