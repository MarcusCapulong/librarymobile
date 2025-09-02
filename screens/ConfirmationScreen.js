import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
const { title, author, isbn, publishedDate, genre } = route.params;

return (
<View style={styles.container}>
<Text>Title: {title}</Text>
<Text>Author: {author}</Text>
<Text>ISBN: {isbn}</Text>
<Text>Published Date: {publishedDate}</Text>
<Text>Genre: {genre}</Text>
<Button title="Go Back" onPress={() => navigation.goBack()} />
</View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, justifyContent: 'center', padding: 20 }
});