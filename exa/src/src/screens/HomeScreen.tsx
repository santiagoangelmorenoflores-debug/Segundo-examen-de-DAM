// src/screens/HomeScreen.tsx

import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Button, ActivityIndicator, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { PostCard } from '../components/CharacterCard'; 
import { Character } from '../types/character';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<HomeProps> = ({ navigation }) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {

      const response = await fetch('https://rickandmortyapi.com/api/character');
      const data = await response.json();
      
      setCharacters(data.results); 
    } catch (error) {
      console.error("Error al obtener personajes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerButton}>
         <Button 
          title="Ir a Recurso Móvil (Cámara)" 
          onPress={() => navigation.navigate('Permissions')}
          color="#841584"
        />
      </View>

      {isLoading ? (
        <View style={styles.loader}>
            <ActivityIndicator size="large" color="#00ff00" />
            <Text>Cargando Personajes...</Text>
        </View>
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard 
              name={item.name}
              image={item.image}
              status={item.status}

              onPress={() => navigation.navigate('Detail', { 
                  itemId: item.id, 
                  title: item.name,
                  
                  otherParam: item 
              } as any)} 
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0' },
  headerButton: { padding: 10, backgroundColor: '#fff', marginBottom: 5 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});

export default HomeScreen;