import { ChevronRightIcon } from '@/components/icons/ChevronRightIcon';
import { DropDownIcon } from '@/components/icons/DropDownIcon';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { UnitType } from '@/components/Types';
import { ConverionItemsCONST } from '@/constants/Constants';
import { fetchRatesFromAPI } from '@/utils/fetchRates';
import { format } from 'date-fns';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const formattedDate = format(new Date(), 'MMM d, yyyy');

export default function ExchangeRateScreen() {
  const currencyList = ConverionItemsCONST.find((item) => (item.convertionType === 'currency'))?.items || []
  const firstCurrency = currencyList[0] || { sign: '$', shortDesc: 'USD', desc: 'US Dollar' }
  const [main, setMain] = useState<UnitType>(firstCurrency)
	const [isMenuVisible, setMenuVisible] = useState(false);
  const [rates, setRates] = useState<Record<string, number>>({});
  const router = useRouter();

  useEffect(() => {
    const fetchRates = async () => {
      const list = currencyList.filter((item) => item.shortDesc !== main.shortDesc);
      const codes = list.map((item) => item.shortDesc);

      try {
        const rates = await fetchRatesFromAPI(main.shortDesc, codes);
        setRates(rates);
      } catch (error) {
        console.error('Error fetching rates:', error);
      }
    };

    fetchRates();
  }, [main]);

  const handleMainSelect = (currency: UnitType) => {
    
    setMain(currency);
    setMenuVisible(false);
  };

  const renderItem = ({item} : {item: UnitType}) => {
    const rate = rates[item.shortDesc];

    return (
      <ThemedView style={styles.item}>
        <ThemedView style={styles.left}>
          <ThemedText style={styles.itemText}>
            {item.shortDesc}
          </ThemedText>
          <ThemedText style={styles.itemDesc}>{item.desc}</ThemedText>
        </ThemedView>

        <ThemedView style={styles.right}>
          <ThemedText style={styles.itemText}>
            {rate !== undefined ? rate.toFixed(2) : '...'}
          </ThemedText>
          <TouchableOpacity onPress={() => (router.push({
            pathname: '/(tabs)/exchange-rate/[id]',
            params: {
              id: item.shortDesc,
              main: main.shortDesc,
            }
          }))}>
            <ChevronRightIcon></ChevronRightIcon>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    )
  }

  return (
      <SafeAreaProvider style={styles.container}>
        <SafeAreaView style={styles.safeContainer}>
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Currency exchange rate</ThemedText>
          </ThemedView>
          <ThemedView style={styles.mainCurrencyBlock}>
            <ThemedText style={styles.currencyText}>Main currency</ThemedText>
            <TouchableOpacity
              style={styles.dropdownCurrencyBlock}
              onPress={() => setMenuVisible(true)}
            >
              <ThemedText style={styles.currencyShortDesc}>{main.desc}</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.currencySign}>{main.sign}</ThemedText>
              <DropDownIcon isUp={isMenuVisible}></DropDownIcon>
            </TouchableOpacity>
          
            {isMenuVisible && (
              <ThemedView style={styles.dropdownMenu}>
                {currencyList.map((currency, index) => {
                  const isSelected = currency.sign === main.sign;

                  return (
                    <Pressable
                      key={currency.sign}
                      style={[
                        styles.dropdownItem,
                        isSelected && styles.dropdownItemSelected,
                        index === 0 && styles.firstItem,
                        index === currencyList.length - 1 && styles.lastItem
                      ]}
                      onPress={() => handleMainSelect(currency)}
                    >
                      <ThemedText style={[
                        styles.dropdownText,
                        isSelected && styles.dropdownTextSelected
                      ]}>{currency.shortDesc}</ThemedText>
                      <ThemedText style={[styles.desc, isSelected && {color: 'rgba(215, 215, 215, 1)'}]}>{currency.desc}</ThemedText>
                    </Pressable>
                  )
                })}
              </ThemedView>
            )}
          </ThemedView>
          <ThemedText style={styles.updatedDate}>
            Currency rate for {formattedDate}
          </ThemedText>

          <FlatList
            data={currencyList.filter((item) => item.sign !== main.sign)}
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
        </SafeAreaView>
        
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
  },
  header: {
		flexDirection: 'row',
    alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: 16,
		zIndex: 100
	},
  mainCurrencyBlock: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'rgba(16, 78, 179, 1)',
    borderRadius: 18,
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative'
  },
  currencyText: {
    color: 'rgba(215, 215, 215, 1)',
    fontSize: 12,
    fontFamily: 'InterSemiBold'
  },
  dropdownCurrencyBlock: {
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent'
  },
  currencyShortDesc: {
    color: 'rgba(215, 215, 215, 1)',
    fontSize: 12,
  },
  currencySign: {
    color: '#FFF',
    fontSize: 24,
    lineHeight: 32
  },

  dropdownMenu: {
		position: 'absolute',
		top: 68,
    left: 0,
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
		paddingVertical: 12,
		backgroundColor: '#f4f7fb',
    flexDirection: 'row',
    gap: 10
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
  desc: {
    color: 'rgba(156, 156, 156, 1)'
  },
	firstItem: {
		borderTopLeftRadius: 16,
		borderTopRightRadius: 16,
	},
  lastItem: {
		borderBottomLeftRadius: 16,
		borderBottomRightRadius: 16,
	},

  updatedDate: {
    fontSize: 12,
		lineHeight: 24,
		color: 'rgba(156, 156, 156, 1)',
		textAlign: 'right',
		marginBottom: 24,
    marginTop: 8
  },

  item: {
    backgroundColor: 'rgba(244, 246, 250, 1)',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16
  },
  left: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: 'transparent'
  },
  itemText: {
    color: 'rgba(24, 24, 24, 1)',
    fontSize: 14,
    fontFamily: 'InterSemiBold'
  },
  itemDesc: {
    color: 'rgba(156, 156, 156, 1)',
    fontSize: 12
  },
  right: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: 'transparent'
  },
});
