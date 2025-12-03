import React from 'react';
import { View, Text } from 'react-native';

export default function DetailsScreen({ route }) {
  // route.params contient les données passées par navigation.navigate('Details', { id: 42 })
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>📄 Écran de détails</Text>
      {route.params && <Text>ID reçu : {route.params.id}</Text>}
    </View>
  );
}