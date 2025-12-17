/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useEffect, useState } from 'react';
import { Button, StatusBar, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import NativeLocalStorage from './src/specs/NativeLocalStorage';
import SampleTurboModule from './src/specs/NativeSampleModule';

function App() {
  const [value, setValue] = useState<string | null>(null);

  const [editingValue, setEditingValue] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const savedValue = await NativeLocalStorage.getItem('myKey');
      setValue(savedValue ?? '');
    })();
  }, []);

  const handleSave = async () => {
    await NativeLocalStorage.setItem(editingValue ?? '', 'mykey');
    const savedValue = await NativeLocalStorage.getItem('mykey');
    setValue(savedValue);
  };

  const handleDelete = async () => {
    await NativeLocalStorage.removeItem('mykey');
    setValue('');
  };

  const handleClear = async () => {
    await NativeLocalStorage.clear();
    setValue('');
  };

  const handeReverString = () => {
    const revString = SampleTurboModule.reverseString(value ?? '');
    setValue(revString);
  };

  return (
    <SafeAreaProvider>
      <StatusBar />
      <SafeAreaView>
        <Text style={styles.text}>
          Current stored value is: {value ?? 'No Value'}
        </Text>
        <TextInput
          placeholder="Enter the text you want to store"
          style={styles.textInput}
          onChangeText={setEditingValue}
        />
        <Button title="Savle" onPress={handleSave} />
        <Button title="Delete" onPress={handleDelete} />
        <Button title="Clear" onPress={handleClear} />
        <Button title="Reverser String" onPress={handeReverString} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  text: {
    margin: 10,
    fontSize: 20,
  },
  textInput: {
    margin: 10,
    height: 40,
    borderColor: 'black',
    borderWidth: 1,
    paddingLeft: 5,
    paddingRight: 5,
    borderRadius: 5,
  },
});
export default App;
