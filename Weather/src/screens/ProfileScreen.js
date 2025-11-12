import  { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import { TempUnitContext } from "../context/TempUnitContext";


const ProfileScreen = () => {
  const { isCelsius, toggleUnit } = useContext(TempUnitContext);
  const [newsCategory, setNewsCategory] = useState("Technology");

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.avatarContainer}>
        <Image
          source={require("../../assets/avatar.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Vignesh</Text>
        <Text style={styles.location}>Bangalore, India</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.preference}>
          <Text style={styles.label}>Weather Unit:</Text>
          <Text style={styles.value}>
            {isCelsius ? "Celsius (°C)" : "Fahrenheit (°F)"}
          </Text>
          <Switch value={isCelsius} onValueChange={toggleUnit} />
        </View>

        <View style={styles.preference}>
          <Text style={styles.label}>Favorite News Category:</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={newsCategory}
              style={styles.picker}
              onValueChange={(itemValue) => setNewsCategory(itemValue)}
            >
              <Picker.Item label="Technology" value="Technology" />
              <Picker.Item label="Business" value="Business" />
              <Picker.Item label="Health" value="Health" />
              <Picker.Item label="Sports" value="Sports" />
              <Picker.Item label="Entertainment" value="Entertainment" />
              <Picker.Item label="Science" value="Science" />
            </Picker>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Info</Text>
        <Text style={styles.infoText}>Version: 1.0.0</Text>
        <Text style={styles.infoText}>Last Updated: Nov 7, 2025</Text>
        <Text style={styles.infoText}>Made by: You</Text>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECDBBA",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#333",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 10,
  },
  location: {
    fontSize: 16,
    color: "#666",
  },
  section: {
    marginVertical: 18,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#C84B31",
  },
  preference: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  value: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  pickerWrapper: {
  borderWidth: 1,
  borderColor: "#666",
  borderRadius: 8,
  marginTop: 5,
  overflow: "hidden",
  },
  picker: {
  height: 60,
  width: "100%",
  },
  infoText: {
    fontSize: 14,
    color: "#444",
    marginBottom: 5,
  },
});

