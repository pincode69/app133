
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
	FlatList,
	StyleSheet
} from "react-native";
import { getHistory } from '../utils/StorageProcess';
import { ThemedText } from './ThemedText';
import { ThemedView } from "./ThemedView";
import { ConverionHistoryItem, ConversionType } from "./Types";

export default function HistoryComponent({type}: {type: ConversionType}) {

    const [list, setList] = useState<ConverionHistoryItem[]>([])

    useFocusEffect(
        useCallback(() => {
        const fetchHistory = async () => {
            const history = await getHistory();
            setList(history);
        };

        fetchHistory();
        }, [])
    );

    const renderItem = ({item} : {item: ConverionHistoryItem}) => {
        return (
            <ThemedView style={styles.item}>
                <ThemedText style={styles.itemText}>
                    <ThemedText style={styles.bold}>
                        {item.item1.sign} {item.value1}
                    </ThemedText>{' '}
                        ({item.item1.shortDesc}) ={' '}
                    <ThemedText style={styles.bold}>
                        {item.item2.sign} {item.value2}
                    </ThemedText>{' '}
                        ({item.item2.shortDesc})
                </ThemedText>
            </ThemedView>
        )
    }

    return (
        <ThemedView style={styles.container}>
            {
                list.length !== 0 ? (
                    <FlatList
                        data={list.filter((item) => item.type === type)}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={(historyItem) => (renderItem(historyItem))}
                        horizontal={false}
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        nestedScrollEnabled={true}
                        contentContainerStyle={{
                            gap: 8,
                            flex: 1
                        }}  
                    />
                ) : (
                    <ThemedText style={styles.noList}>Feel free to convert value to see the history</ThemedText>
                )
            }
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    container: {
		gap: 8,
		flex: 1
    },
	item: {
		backgroundColor: 'rgba(244, 246, 250, 1)',
		padding: 16,
		borderRadius: 16,
	},
	itemText: {
		fontSize: 14,
		lineHeight: 22,
		color: 'rgba(156, 156, 156, 1)',
		fontFamily: 'InterLight',
		width: '100%',
	},
	noList: {
		width: 208,
		fontSize: 12,
		lineHeight: 20,
		color: 'rgba(156, 156, 156, 1)',
		textAlign: 'center',
		marginHorizontal: 'auto',
	},
	bold: {
		fontWeight: 'bold',
		color: 'rgba(24, 24, 24, 1)',
		fontFamily: 'InterSemiBold',
	},
})
