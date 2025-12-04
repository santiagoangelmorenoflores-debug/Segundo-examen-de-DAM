// src/components/PostCard.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

interface CardProps {
  name: string;
  image: string;
  status: string;
  onPress: () => void;
}

export const PostCard: React.FC<CardProps> = ({ name, image, status, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {}
      <Image source={{ uri: image }} style={styles.image} />
      
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.status}>Estado: {status}</Text>
      </View>
      
      <Text style={styles.arrow}>➜</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 10,
    // Sombras
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  status: {
    fontSize: 14,
    color: '#666',
  },
  arrow: {
    fontSize: 20,
    color: '#007AFF',
  },
});