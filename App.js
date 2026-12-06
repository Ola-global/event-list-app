
import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  StatusBar,
  ActivityIndicator
} from 'react-native';

import eventsData from './data/events.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEvents(eventsData);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const filteredEvents = events.filter((event) => {
    const search = searchQuery.toLowerCase();

    return (
      event.title.toLowerCase().includes(search) ||
      event.location.toLowerCase().includes(search) ||
      event.category.toLowerCase().includes(search)
    );
  });

  function renderEvent({ item }) {
    return (
      <View style={styles.eventCard}>
        <View style={styles.cardTop}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.eventDate}>{item.date}</Text>
        </View>

        <Text style={styles.eventTitle}>{item.title}</Text>

        <Text style={styles.location}>
          📍 {item.location}
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FC" />

      <View style={styles.header}>
        <Text style={styles.heading}>Discover Events</Text>
        <Text style={styles.subtitle}>
          Find events worth showing up for.
        </Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search events, locations or categories..."
        placeholderTextColor="#9298A5"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        <Text style={styles.eventCount}>
          {filteredEvents.length} events
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#635BFF" />
          <Text style={styles.loadingText}>Loading events...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredEvents}
          renderItem={renderEvent}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyTitle}>No events found</Text>
              <Text style={styles.emptyText}>
                Try searching with another name or category.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC',
    paddingHorizontal: 20,
  },

  header: {
    marginBottom: 25,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#171923',
  },

  subtitle: {
    fontSize: 14,
    color: '#737987',
    marginTop: 7,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 14,
    marginBottom: 25,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#171923',
  },

  eventCount: {
    fontSize: 13,
    color: '#737987',
  },

  listContent: {
    paddingBottom: 30,
  },

  eventCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E9EBF2',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },

  category: {
    color: '#635BFF',
    backgroundColor: '#EFEEFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    fontSize: 11,
    fontWeight: '600',
  },

  eventDate: {
    color: '#737987',
    fontSize: 12,
  },

  eventTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#171923',
    marginBottom: 10,
  },

  location: {
    fontSize: 12,
    color: '#737987',
    lineHeight: 19,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  loadingText: {
    marginTop: 12,
    color: '#737987',
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#171923',
  },

  emptyText: {
    fontSize: 13,
    color: '#737987',
    marginTop: 8,
    textAlign: 'center',
  },
});
