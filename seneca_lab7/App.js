import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  BackHandler,
} from 'react-native';

const API_URL = 'https://randomuser.me/api/';

export default function App() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Failed to fetch user.');
      }

      const data = await response.json();

      setUser(data.results[0]);
      setShowProfile(false);

    } catch (err) {
      setError('Unable to load user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {

    const backAction = () => {
      if (showProfile) {
        setShowProfile(false);
        return true;
      }

      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();

  }, [showProfile]);

  const fullName = user
    ? `${user.name.title} ${user.name.first} ${user.name.last}`
    : '';

  const fullAddress = user
    ? `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.postcode}, ${user.location.country}`
    : '';

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <SafeAreaView style={styles.app}>

      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <View style={styles.header}>

        {showProfile && (
          <TouchableOpacity
            onPress={() => setShowProfile(false)}
            style={styles.backButton}
          >
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.headerTitle}>
          {showProfile ? 'Profile' : 'Home'}
        </Text>

      </View>

      {loading ? (

        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>
            Loading random user...
          </Text>
        </View>

      ) : error ? (

        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={fetchUser}
          >
            <Text style={styles.buttonText}>TRY AGAIN</Text>
          </TouchableOpacity>
        </View>

      ) : user && !showProfile ? (

        <View style={styles.homeContainer}>

          <TouchableOpacity
            onPress={() => setShowProfile(true)}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: user.picture.large }}
              style={styles.homeImage}
            />

            <Text style={styles.homeName}>
              {user.name.first} {user.name.last}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={fetchUser}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              RANDOM USER
            </Text>
          </TouchableOpacity>

        </View>

      ) : user && showProfile ? (

        <ScrollView
          style={styles.profileScroll}
          contentContainerStyle={styles.profileContainer}
        >

          <Image
            source={{ uri: user.picture.large }}
            style={styles.profileImage}
          />

          <Text style={styles.profileName}>
            {fullName}
          </Text>

          <View style={styles.section}>

            <Text style={styles.sectionTitle}>
              About
            </Text>

            <Text style={styles.infoText}>
              Age: {user.dob.age}
            </Text>

            <Text style={styles.infoText}>
              Birthday: {formatDate(user.dob.date)}
            </Text>

            <Text style={styles.infoText}>
              Gender: {user.gender}
            </Text>

            <Text style={styles.infoText}>
              Address: {fullAddress}
            </Text>

          </View>

          <View style={styles.section}>

            <Text style={styles.sectionTitle}>
              Contact
            </Text>

            <Text style={styles.infoText}>
              Email: {user.email}
            </Text>

            <Text style={styles.infoText}>
              Phone: {user.phone}
            </Text>

            <Text style={styles.infoText}>
              Cell: {user.cell}
            </Text>

          </View>

          <View style={styles.section}>

            <Text style={styles.sectionTitle}>
              Other
            </Text>

            <Text style={styles.infoText}>
              Date registered: {formatDate(user.registered.date)}
            </Text>

            <Text style={styles.infoText}>
              Nationality: {user.nat}
            </Text>

            <Text style={styles.infoText}>
              Username: {user.login.username}
            </Text>

          </View>

        </ScrollView>

      ) : null}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  app: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  header: {
    height: 55,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD',
  },

  headerTitle: {
    fontSize: 16,
    color: '#222222',
    marginLeft: 10,
  },

  backButton: {
    paddingRight: 5,
    justifyContent: 'center',
  },

  backText: {
    fontSize: 30,
    color: '#333333',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: '#555555',
  },

  errorText: {
    color: '#D32F2F',
    marginBottom: 15,
    textAlign: 'center',
  },

  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  homeImage: {
    width: 130,
    height: 130,
    resizeMode: 'cover',
    alignSelf: 'center',
  },

  homeName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 3,
    elevation: 2,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  profileScroll: {
    flex: 1,
  },

  profileContainer: {
    padding: 15,
    alignItems: 'center',
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 5,
    resizeMode: 'cover',
    marginTop: 5,
  },

  profileName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 8,
    marginBottom: 15,
    textAlign: 'center',
  },

  section: {
    width: '100%',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD',
    paddingBottom: 10,
  },

  sectionTitle: {
    fontSize: 13,
    color: '#555555',
    marginBottom: 7,
    fontWeight: '500',
  },

  infoText: {
    fontSize: 11,
    color: '#333333',
    lineHeight: 17,
  },

});