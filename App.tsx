import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Aula 20/02</Text>
      <Button title="Clique Aqui"
      onPress={()=> alert('Botão Clicado')}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgb(17, 18, 85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize:40,
    color: 'white',
  }
});
