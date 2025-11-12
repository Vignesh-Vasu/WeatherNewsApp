import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  Alert,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  RefreshControl,
  Dimensions,
  FlatList,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import { TempUnitContext } from "../context/TempUnitContext";


const API_KEY = "31234278e3a83a72c96e65dcfa2f2504"; 

const WeatherScreen = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const { isCelsius } = useContext(TempUnitContext);

  const loadForecast = async () => {
    try {
      setRefreshing(true);

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permission denied",
          "Location permission is required to fetch weather data."
        );
        setRefreshing(false);
        return;
      }

      
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

     
      const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${location.coords.latitude}&lon=${location.coords.longitude}&units=metric&appid=${API_KEY}`;

      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${location.coords.latitude}&lon=${location.coords.longitude}&units=metric&appid=${API_KEY}`;
      
      const [currentRes, forecastRes] = await Promise.all([
        fetch(currentUrl),
        fetch(forecastUrl),
      ]);



      if (!currentRes.ok || !forecastRes.ok) {
        Alert.alert("Error", "Failed to fetch weather data. Check your API key.");
        setWeatherData(null);
        return;
      } 
      
      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();
      
     
      setWeatherData({
          current: currentData, 
          forecast: forecastData,
      });
    } catch (e) {
      console.error("Weather fetch error:", e);
      Alert.alert("Error", "Unable to fetch weather data.");
      setWeatherData(null);
    } finally {
      setRefreshing(false);
    }
  };

 
  useEffect(() => {
    loadForecast();
  }, []);

  if (!weatherData) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large"  />
      </SafeAreaView>
    );
  }

  const convertTemp = (tempC) => (isCelsius ? tempC : (tempC * 9) / 5 + 32);
  const unitLabel = isCelsius ? "°C" : "°F";

  const current = weatherData.current.weather[0];
  
  const today = new Date().toISOString().split("T")[0];



const todayForecast = weatherData.forecast.list.filter((item) => {
  const itemDate = new Date(item.dt * 1000).toISOString().split("T")[0];
  return itemDate === today;
});


const groupedForecast = weatherData.forecast.list.reduce((acc, item) => {
  const date = new Date(item.dt * 1000).toISOString().split("T")[0];
  if (!acc[date]) acc[date] = [];
  acc[date].push(item);
  return acc;
}, {});

const nextFiveDays = Object.entries(groupedForecast)
  .filter(([date]) => date !== today)
  .slice(0, 5);


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadForecast} />
        }
        style={{ marginTop: 50 }}
      >
        <Text style={styles.title}>Current Weather</Text>
        <Text style={{ textAlign: "center" }}>Your Location</Text>

        <View style={styles.current}>
          <Image
            style={styles.largeIcon}
            source={{
              uri: `https://openweathermap.org/img/wn/${current.icon}@4x.png`,
            }}
          />
           <Text style={styles.currentTemp}>
             {Math.round(convertTemp(weatherData.current.main.temp))}{unitLabel}
           </Text>
        </View>

        <Text style={styles.currentDescription}>{current.description}</Text>

        <View style={styles.extraInfo}>
          <View style={styles.info}>
            <Image
              source={require("../../assets/temp.png")}
              style={styles.infoIcon}
            />
            <Text style={styles.text}>
              {weatherData.current.main.feels_like}°C
            </Text>
            <Text style={styles.text}>Feels Like</Text>
          </View>

          <View style={styles.info}>
            <Image
              source={require("../../assets/humidity.png")}
              style={styles.infoIcon}
            />
            <Text style={styles.text}>{weatherData.current.main.humidity}%</Text>
            <Text style={styles.text}>Humidity</Text>
          </View>
        </View>

<Text style={styles.subtitle}>Today's Forecast</Text>
<FlatList
  horizontal
  showsHorizontalScrollIndicator={false}
  data={todayForecast}
  keyExtractor={(item) => item.dt.toString()}
  renderItem={({ item }) => {
    const weather = item.weather[0];
    const dt = new Date(item.dt * 1000);
    return (
      <View style={styles.hour}>
        <Text style={{ fontWeight: "bold", color: "#346751" }}>
          {dt.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
        <Text style={{ fontWeight: "bold", color: "#346751" }}>
          {Math.round(item.main.temp)}°C
        </Text>
        <Image
          style={styles.smallIcon}
          source={{
            uri: `https://openweathermap.org/img/wn/${weather.icon}@2x.png`,
          }}
        />
        <Text style={{ fontWeight: "bold", color: "#346751" }}>
          {weather.description}
        </Text>
      </View>
    );
  }}
/>

<Text style={styles.subtitle}>5-day forecast</Text>
{nextFiveDays.map(([date, items]) => {
  const dayLabel = new Date(date).toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const dayIcon = items[0].weather[0].icon;
  const dayTemp = Math.round(
    items.reduce((sum, item) => sum + item.main.temp, 0) / items.length
  );

  return (
    <View key={date} style={{ flexDirection: "row", alignItems: "center", marginBottom: 10, marginLeft: 10 }}>
      <Image
        style={{ width: 50, height: 50 }}
        source={{
          uri: `https://openweathermap.org/img/wn/${dayIcon}@2x.png`,
        }}
      />
      <Text style={{ fontSize: 18, fontWeight: "bold", marginLeft: 10 }}>
        {dayLabel} - {dayTemp}°C
      </Text>
    </View>
  );
})}

      </ScrollView>
    </SafeAreaView>
  );
};

export default WeatherScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECDBBA",
  },
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    textAlign: "center",
    fontSize: 36,
    fontWeight: "bold",
    color: "#C84B31",
  },
  subtitle: {
    fontSize: 24,
    marginVertical: 12,
    marginLeft: 15,
    color: "#C84831",
    fontWeight: "bold",
  },
  current: {
    flexDirection: "row",
    alignItems: "center",
    alignContent: "center",
    justifyContent: "center",
  },
  largeIcon: {
    width: 150,
    height: 150,
  },
  currentTemp: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginLeft: 10,
  },
  currentDescription: {
    width: "100%",
    textAlign: "center",
    fontWeight: "500",
    fontSize: 24,
    marginBottom: 5,
  },
  info: {
    width: Dimensions.get("screen").width / 2.5,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 15,
    justifyContent: "center",
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 50,
  },
  extraInfo: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    padding: 10,
  },
  text: {
    fontSize: 20,
    color: "#fff",
    textAlign: "center",
  },
  hour: {
    padding: 6,
    alignItems: "center",
  },
  smallIcon: {
    width: 80,
    height: 80,
  },
});
