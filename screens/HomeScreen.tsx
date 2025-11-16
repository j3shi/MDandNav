import { View, Text, StyleSheet } from 'react-native'
import React, { useLayoutEffect } from 'react'
import { Appbar } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>

export default function HomeScreen({ navigation }: Props) {

  useLayoutEffect(() => {
    navigation.setOptions({
        headerStyle: {backgroundColor: 'black'},
        headerTintColor: '#fff',
        headerRight: () => (
            <Appbar.Action 
            icon="arrow-right"
            color="white"
            onPress={() => navigation.navigate('SecondScreen')}
            />
        )
    })
  }, [navigation])  

  return (
    <View style={styles.container}>
      <Text>HomeScreen</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
    }
})