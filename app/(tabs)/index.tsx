import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useAgregarCarro, useCarros } from "../../src/hooks/useCarros";
import { useAuth } from '../../src/providers/auth-provider';

export default function App() {
  const router = useRouter(); //Navegacion entre pantallas
  const { signOut } = useAuth(); 
  const [marca, setMarca] = useState(''); // Estado para el input de marca
  const { data: carros = [] } = useCarros();
  const agregarMutation = useAgregarCarro();

  const agregar = () => {
    agregarMutation.mutate(marca, {// Agregar un nuevo carro con la marca ingresada
      onSuccess: () => {// Refrescar la lista de carros después de agregar uno nuevo
        setMarca('');// Limpiar el input después de agregar
      },
    });
  };

  const handleLogout = async () => {
    await signOut();// Cerrar sesión del usuario en supabase
    router.replace('/login');// Redirigir al usuario a la pantalla de login después de cerrar sesión
  };

//Renderizar la interfaz de usuario con un encabezado, un formulario para agregar carros y una lista de carros registrados

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>Sesión activa</Text>
          <Text style={styles.title}>Gestión de carros</Text>
        </View>
        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Salir</Text>
        </Pressable>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Agregar carro</Text>
        <TextInput
          value={marca}
          onChangeText={setMarca}
          placeholder="Marca"
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />
        <Button title="Agregar" onPress={agregar} />
      </View>

      <FlatList
        data={carros} // Lista de carros obtenida del hook useCarros
        keyExtractor={(item) => item.id} // Clave única para cada elemento de la lista
        contentContainerStyle={styles.list} // Estilos para el contenedor de la lista 
        ListEmptyComponent={<Text style={styles.emptyState}>Todavía no hay carros registrados.</Text>} // Componente que se muestra cuando la lista está vacía
        renderItem={renderCarroItem}// Función para renderizar cada elemento de la lista de carros
      />
    </View>
  );
}

const renderCarroItem = ({ item }: { item: { marca: string } }) => (
  <View style={styles.item}>
    <Text style={styles.itemText}>{item.marca}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
    paddingTop: 60,
    gap: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kicker: {
    color: '#64748b',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    color: '#0f172a',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  logoutText: {
    color: '#f8fafc',
    fontWeight: '700',
  },
  formCard: {
    backgroundColor: '#e2e8f0',
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  input: {
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  list: {
    gap: 12,
    paddingBottom: 24,
  },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  itemText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    color: '#64748b',
    textAlign: 'center',
    paddingVertical: 24,
  },
});
