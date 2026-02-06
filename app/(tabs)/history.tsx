import HistoryComponent from '@/components/HistoryComponent';
import { SettingsIcon } from '@/components/icons/SettingsIcon';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ConversionType } from '@/components/Types';
import { conversionTypes } from '@/constants/Constants';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const [isMenuVisible, setMenuVisible] = useState(false);
  const [selectedConversionType, setSelectedConversionType] = useState<ConversionType>('currency');

  const handleTypeSelect = (type: ConversionType) => {
		setSelectedConversionType(type);
		setMenuVisible(false);
	};

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <ThemedView style={styles.header}>
          <ThemedText type="subtitle">History</ThemedText>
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
          <HistoryComponent type={selectedConversionType}></HistoryComponent>
        </ThemedView>

        
        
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

  body: {
    flex: 1,
    justifyContent: 'center',
  }
});
