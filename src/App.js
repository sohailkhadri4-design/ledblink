import React, { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "esp8266-led-ba978.firebaseapp.com",
  databaseURL: "https://esp8266-led-ba978-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "esp8266-led-ba978",
  storageBucket: "esp8266-led-ba978.appspot.com",
  messagingSenderId: "XXXXXXXX",
  appId: "XXXXXXXX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

function App() {
  const [ledState, setLedState] = useState(0);

  useEffect(() => {
    const ledRef = ref(database, "control/led");

    onValue(ledRef, (snapshot) => {
      const data = snapshot.val();
      setLedState(data);
    });
  }, []);

  const turnOn = () => {
    set(ref(database, "control/led"), 1);
  };

  const turnOff = () => {
    set(ref(database, "control/led"), 0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>ESP8266 LED Control</h1>

      <h2>LED is {ledState === 1 ? "ON 🔵" : "OFF ⚫"}</h2>

      <button onClick={turnOn} style={{ padding: "10px 20px", margin: "10px" }}>
        Turn ON
      </button>

      <button onClick={turnOff} style={{ padding: "10px 20px", margin: "10px" }}>
        Turn OFF
      </button>
    </div>
  );
}

export default App;