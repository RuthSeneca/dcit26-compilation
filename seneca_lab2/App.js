
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <ScrollView style={styles.content}>

        <Text style={styles.heading}>Name:</Text>
        <Text style={styles.info}>Janella Ruth Seneca</Text>

        <Text style={styles.heading}>Age:</Text>
        <Text style={styles.info}>20</Text>

        <Text style={styles.heading}>Course/Year/Section:</Text>
        <Text style={styles.info}>
          BS Computer Science, 3rd Year, Section 5
        </Text>

        <Text style={styles.heading}>About Me:</Text>
        <Text style={styles.info}>
          I am a Computer Science student who wants to be
          successful in the technology field someday. I would
          like to be a Java Developer in the near future.
        </Text>

        <Text style={styles.heading}>Achievements:</Text>
        <Text style={styles.info}>
          • Dean's Lister (2024-2025){'\n'}
          • Academic Excellence Award{'\n'}
        </Text>

        <Text style={styles.heading}>Skills:</Text>
        <Text style={styles.info}>
          • Java Programming{'\n'}
          • Basic HTML and CSS{'\n'}
          • PHP and MySQL{'\n'}
          • Problem Solving{'\n'}
          • Web Development
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F7',
    paddingTop: 45,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#222222',
  },

  content: {
    flex: 1,
  },

  heading: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 12,
  },

  info: {
    fontSize: 13,
    color: '#555555',
    marginTop: 3,
    lineHeight: 19,
  },
});
