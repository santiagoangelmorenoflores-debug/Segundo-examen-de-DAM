import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;


const traducciones: { [key: string]: string } = {
 
  Alive: 'Vivo 🟢',
  Dead: 'Muerto 🔴',
  unknown: 'Desconocido ❓',
 
  Human: 'Humano',
  Alien: 'Alienígena',
};


const traducir = (texto: string) => {
  return traducciones[texto] || texto;
};

const DetailScreen: React.FC<DetailProps> = ({ route }) => {
  const { title, otherParam } = route.params as any; 
  const character = otherParam;

  return (
    <View style={styles.container}>
      <Image source={{ uri: character.image }} style={styles.bigImage} />
      
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.card}>
        {}
        <Text style={styles.info}>
          <Text style={styles.label}>Especie: </Text> 
          {traducir(character.species)}
        </Text>
        
        <Text style={styles.info}>
          <Text style={styles.label}>Estado: </Text> 
          {traducir(character.status)}
        </Text>
        
        <Text style={styles.info}>
          <Text style={styles.label}>Origen: </Text> 
          {character.origin?.name === 'unknown' ? 'Desconocido' : character.origin?.name}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  bigImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#00ff00', 
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  card: {
    width: '100%',
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    elevation: 2,
  },
  info: {
    fontSize: 18,
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  label: {
    fontWeight: 'bold',
    color: '#007AFF', 
  }
});

export default DetailScreen;