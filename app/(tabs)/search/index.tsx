import { Stack } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, type NativeSyntheticEvent } from 'react-native';

type SearchBarTextEvent = NativeSyntheticEvent<{ text?: string }>;

export default function SearchRoute() {
  const [query, setQuery] = useState('');

  return (
    <>
      <Stack.Screen options={{ headerShown: true }}>
        <Stack.Screen.Title>Search</Stack.Screen.Title>
      </Stack.Screen>
      <Stack.SearchBar
        placement="automatic"
        placeholder="Search"
        onChangeText={(event: SearchBarTextEvent) => {
          setQuery(event.nativeEvent.text ?? '');
        }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.text}>Query: {query || '(empty)'}</Text>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  text: {
    fontSize: 16,
  },
});
