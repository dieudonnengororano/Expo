

import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const App = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Row for Username and Edit Profile button */}
        <View style={styles.row}>
          <Text style={styles.username}>Jenny_k09</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Row for Profile Image and Profile Name */}
        <View style={styles.profileRow}>
          <Image
            source={require('../assets/images/favicon.png')}
            style={styles.profileImage}
          />
          <View style={styles.nameAndNumber}>
            <Text style={styles.name}>Jenny Kohnhold</Text>
            <Text style={styles.number}>320</Text>
            <Text style={styles.Following}>Following</Text>
            <Text style={styles.number1}>400</Text>
            <Text style={styles.Followers}>Followers</Text>
            <Text style={styles.number2}>25</Text>
            <Text style={styles.Posts}>Posts</Text>
          </View>
        </View>

        {/* Passionate Text */}
        <View style={styles.passionateContainer}>
          <Text style={styles.passionateText}>
            Passionate about design, photography, and outdoor adventures.
            Always looking to connect with like-minded people!
          </Text>
        </View>

        {/* Image Rows */}
        <View style={styles.imageContainer}>
          <View style={styles.imageRow}>
            <View style={styles.imageBox}>
              <Image
                source={require('../assets/images/android-icon-background.png')}
                style={styles.image}
              />
            </View>
            <View style={styles.imageBox}>
              <Image
                source={require('../assets/images/android-icon-background.png')}
                style={styles.image}
              />
            </View>
            <View style={styles.imageBox}>
              <Image
                source={require('../assets/images/android-icon-background.png')}
                style={styles.image}
              />
            </View>
          </View>
          <View style={styles.imageRow}>
            <View style={styles.imageBox}>
              <Image
                source={require('../assets/images/android-icon-background.png')}
                style={styles.image}
              />
            </View>
            <View style={styles.imageBox}>
              <Image
                source={require('../assets/images/android-icon-background.png')}
                style={styles.image}
              />
            </View>
            <View style={styles.imageBox}>
              <Image
                source={require('../assets/images/android-icon-background.png')}
                style={styles.image}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Footer with Circular Eye + Subscribe Icon */}
      <View style={styles.footer}>

        <TouchableOpacity style={styles.iconContainer}>
          <Icon name="home" size={20} color="#000" />
        </TouchableOpacity>
        
        {/* Compass Icon */}
        <TouchableOpacity style={styles.iconContainer}>
          <Icon name="compass" size={20} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconContainer}>
          <Icon name="plus-square" size={20} color="#000" />
        </TouchableOpacity>
        

        {/* Bell Icon */}
        <TouchableOpacity style={styles.iconContainer}>
          <Icon name="bell-o" size={20} color="#000" />
        </TouchableOpacity>


        <TouchableOpacity style={styles.iconContainer}>
          <View style={styles.greenSquare}>
            <Icon name="user" size={20} color="#C6EE87" />
          </View>
        </TouchableOpacity>

      </View>

    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },

  header: {
    flex: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 10,
  },

  button: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#C7EE86',
    marginLeft: 10,
  },

  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#ddd',
  },

  nameAndNumber: {
    flexDirection: 'column',
    marginLeft: 20,
    justifyContent: 'center',
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  number: {
    marginTop: 20,
    marginLeft: 15,
  },

  Following: {
    marginTop: 5,
  },

  number1: {
    marginLeft: 100,
    marginTop: -46,
  },

  Followers: {
    marginLeft: 80,
    marginTop: 9,
  },

  number2: {
    marginLeft: 175,
    marginTop: -47,
  },

  Posts: {
    marginLeft: 165,
    marginTop: 10,
  },

  passionateContainer: {
    marginTop: 30,
    alignItems: 'flex-start',
  },

  passionateText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: 'black',
  },

  imageContainer: {
    marginTop: 30,
    width: '100%',
    alignItems: 'center',
  },

  imageRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  imageBox: {
    width: '32%',
    height: 100,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 10,
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 10,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
    borderRadius: 20,
  },

  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
  },

  greenSquare: {
    backgroundColor: '#4CAF50',
    width: 30,
    height: 30,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  circleIcon: {
    backgroundColor: 'black',
    width: 35,
    height: 35,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  subscribeCircle: {
    backgroundColor: 'white',  // gold/yellow
    width: 35,
    height: 35,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});


