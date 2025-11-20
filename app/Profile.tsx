import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
            source={require('../assets/images/favicon.png')} // Ensure the path is correct
            style={styles.profileImage}
          />

          {/* Profile Name and Number Below */}
          <View style={styles.nameAndNumber}>
            <Text style={styles.name}>Jenny Kohnhold</Text>
            <Text style={styles.number}>320</Text>  {/* Number below the name */}
            
            <Text style={styles.Following}>Following</Text>
            <Text style={styles.number1}>400</Text>
            <Text style={styles.Followers}>Followers</Text>
            <Text style={styles.number2}>25</Text>
            <Text style={styles.Posts}>Posts</Text>
          </View>
        </View>

        {/* Added Passionate Text Below Profile Image */}
        <View style={styles.passionateContainer}>
          <Text style={styles.passionateText}>
            Passionate about design, photography, and outdoor adventures.
            Always looking to connect with like-minded people!
          </Text>
        </View>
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
    flexDirection: 'row', // Makes username and button sit beside each other
    alignItems: 'center',
    marginBottom: 20, // Adds space between the row and the profile image
  },

  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 10, // Adds space between the username and the button
  },

  button: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#C7EE86',
    marginLeft: 10, // Adjusted for better spacing
  },

  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },

  profileRow: {
    flexDirection: 'row', // Aligns the image and name side by side
    alignItems: 'center', // Vertically aligns the image and text
    marginTop: 20, // Adds space between the previous section and the profile row
  },

  profileImage: {
    width: 100, // Adjust to your image size
    height: 100,
    borderRadius: 50, // Makes it a circle
    borderWidth: 2, // Optional: Adds a border around the profile image
    borderColor: '#ddd', // Border color
  },

  nameAndNumber: {
    flexDirection: 'column', // This stacks the name and number vertically
    marginLeft: 20, // Adds space between the image and the name
    justifyContent: 'center',
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  number: {
    marginTop: 20,  // Adds space between the name and the number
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

  // Add new style for passionate text
  passionateContainer: {
    marginTop: 30, // Space between the profile info and passionate text
    alignItems: 'flex-start', // Align passionate text to the left
  },

  passionateText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: 'black',  // Black color to distinguish the passionate statement
    marginLeft: 0,  // Remove left margin to make it start exactly like the username
  },
});
