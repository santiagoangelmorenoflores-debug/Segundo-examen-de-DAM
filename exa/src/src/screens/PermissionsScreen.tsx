// src/screens/PermissionsScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
const PermissionsScreen: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);


  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert("Permiso denegado", "Necesitas dar permiso para usar la cámara.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };


  const saveToGallery = async () => {
    if (!image) {
      Alert.alert('Error', 'Primero debes tomar una foto.');
      return;
    }

    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'Necesitamos permiso para guardar fotos en tu galería.');
        return;
      }

      await MediaLibrary.createAssetAsync(image);
      Alert.alert('¡Éxito!', 'La foto se ha guardado en tu galería correctamente. 🥳');
      
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'No se pudo guardar la foto.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Evidencia de Recurso Móvil</Text>
      <Text style={styles.subtitle}>Cámara y Galería</Text>

      <View style={styles.imageContainer}>
        {image ? (
          <Image source={{ uri: image }} style={styles.previewImage} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Aquí aparecerá tu foto</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonsContainer}>
        {}
        <TouchableOpacity style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>📷 Tomar Foto</Text>
        </TouchableOpacity>

        {}
        {image && (
          <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={saveToGallery}>
            <Text style={styles.buttonText}>💾 Guardar en Galería</Text>
          </TouchableOpacity>
        )}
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  imageContainer: {
    width: 300,
    height: 300,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    alignItems: 'center',
  },
  placeholderText: {
    color: '#aaa',
  },
  buttonsContainer: {
    flexDirection: 'column',
    gap: 15,
    width: '80%',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 25,
    elevation: 3,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#28a745', 
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PermissionsScreen;