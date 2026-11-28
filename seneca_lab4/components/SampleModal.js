
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Modal,
  Button,
  StyleSheet
} from 'react-native';

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.container}>

        {}
        <Image
          source={{
            uri: 'https://reactnative.dev/img/tiny_logo.png'
          }}
          style={styles.image}
          resizeMode="contain"
        />

        {}
        <ScrollView style={styles.scrollView}>
          <Text style={styles.paragraph}>
            Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Sed do eiusmod tempor incididunt ut labore
            et dolore magna aliqua. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris nisi
            ut aliquip ex ea commodo consequat.

            {'\n\n'}

            Duis aute irure dolor in reprehenderit in voluptate
            velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident,
            sunt in culpa qui officia deserunt mollit anim
            id est laborum.

            {'\n\n'}

            Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Pellentesque habitant morbi tristique
            senectus et netus et malesuada fames ac turpis
            egestas. Integer nec odio. Praesent libero.
            Sed cursus ante dapibus diam.

            {'\n\n'}

            Nulla quis sem at nibh elementum imperdiet.
            Duis sagittis ipsum. Praesent mauris. Fusce nec
            tellus sed augue semper porta. Mauris massa.
            Vestibulum lacinia arcu eget nulla.

            {'\n\n'}

            Class aptent taciti sociosqu ad litora torquent
            per conubia nostra, per inceptos himenaeos.
            Curabitur sodales ligula in libero.
          </Text>
        </ScrollView>

        {}
        <View style={styles.buttonContainer}>
          <Button
            title="CLOSE"
            color="red"
            onPress={onClose}
          />
        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F7',
    padding: 15,
    paddingTop: 35,
  },

  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 15,
  },

  scrollView: {
    flex: 1,
    marginBottom: 10,
  },

  paragraph: {
    fontSize: 14,
    color: '#222222',
    textAlign: 'justify',
    lineHeight: 20,
  },

  buttonContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
});
