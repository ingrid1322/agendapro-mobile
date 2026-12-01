import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';

interface Service {
  id: number;
  name: string;
}

interface Appointment {
  id: number;
  clientName: string;
  clientPhone: string;
  date: string;
  time: string;
  status: string;
  serviceId: number;
  service?: Service;
}

const API_URL = 'https://agendapro-rho-six.vercel.app';

export default function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/appointments`);
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os agendamentos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleComplete = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/api/appointments/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Concluído' }),
      });

      if (response.ok) {
        fetchAppointments();
        Alert.alert('Sucesso', 'Atendimento marcado como concluído!');
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o status.');
    }
  };

  const handleDelete = (id: number, clientName: string) => {
    Alert.alert(
      'Excluir Agendamento',
      `Tem certeza que deseja apagar o horário de ${clientName}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await fetch(`${API_URL}/api/appointments/${id}`, {
                method: 'DELETE',
              });

              if (response.ok) {
                fetchAppointments();
              } else {
                Alert.alert('Erro', 'Não foi possível excluir o agendamento.');
              }
            } catch (error) {
              Alert.alert('Erro', 'Falha de conexão com o servidor.');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AgendaPro Mobile</Text>
        <Text style={styles.subtitle}>Painel do Profissional</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#db2777" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          onRefresh={fetchAppointments}
          refreshing={loading}
          ListEmptyComponent={
            <Text style={styles.empty}>Nenhum agendamento encontrado.</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardInfo}>
                <Text style={styles.clientName}>{item.clientName}</Text>
                <Text style={styles.details}>
                  {item.date} às {item.time} • {item.service?.name || `Serviço #${item.serviceId}`}
                </Text>
                <Text style={styles.phone}>Tel: {item.clientPhone}</Text>
              </View>

              <View style={styles.actions}>
                <Text
                  style={[
                    styles.badge,
                    item.status === 'Concluído' && styles.badgeDone,
                  ]}
                >
                  {item.status}
                </Text>

                <View style={styles.buttonRow}>
                  {item.status !== 'Concluído' && (
                    <TouchableOpacity
                      style={styles.buttonComplete}
                      onPress={() => handleComplete(item.id)}
                    >
                      <Text style={styles.buttonText}>Concluir</Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={styles.buttonDelete}
                    onPress={() => handleDelete(item.id, item.clientName)}
                  >
                    <Text style={styles.buttonText}>Excluir</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f5' },
  header: {
    backgroundColor: '#db2777',
    padding: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  title: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#fce7f3', marginTop: 4 },
  list: { padding: 16 },
  empty: { textAlign: 'center', color: '#71717a', marginTop: 30 },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  cardInfo: { flex: 1, paddingRight: 8 },
  clientName: { fontSize: 16, fontWeight: 'bold', color: '#27272a' },
  details: { fontSize: 13, color: '#52525b', marginTop: 4 },
  phone: { fontSize: 12, color: '#71717a', marginTop: 2 },
  actions: { alignItems: 'flex-end', gap: 8 },
  badge: {
    fontSize: 12,
    backgroundColor: '#fce7f3',
    color: '#be185d',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
    fontWeight: '600',
  },
  badgeDone: { backgroundColor: '#dcfce7', color: '#15803d' },
  buttonRow: { flexDirection: 'row', gap: 6 },
  buttonComplete: {
    backgroundColor: '#16a34a',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonDelete: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});