// screens/ChatScreen.tsx

import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "../firebase";

import * as ImagePicker from "react-native-image-picker";
import { storage } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { db } from "../firebase";

const messagesRef = collection(db, "messages");

type Props = NativeStackScreenProps<RootStackParamList, "Chat">;

export default function ChatScreen({ route }: Props) {
  const { username } = route.params;

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loadingLocal, setLoadingLocal] = useState(true);

  // load history dari local storage
  const loadHistoryFromLocal = async () => {
    try {
      const json = await AsyncStorage.getItem("chat_history");
      if (json) {
        setMessages(JSON.parse(json));
      }
    } catch (err) {
      console.log("Gagal load history:", err);
    }
    setLoadingLocal(false);
  };

  // simpan chat local storage
  const saveMessagesToLocal = async (messagesArray: any[]) => {
    try {
      await AsyncStorage.setItem("chat_history", JSON.stringify(messagesArray));
    } catch (err) {
      console.log("Gagal menyimpan history:", err);
    }
  };

  useEffect(() => {
    loadHistoryFromLocal(); 

    const q = query(messagesRef, orderBy("createdAt", "asc"));

    const unsub = onSnapshot(q, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((doc) => list.push({ id: doc.id, ...doc.data() }));

      setMessages(list);
      saveMessagesToLocal(list); 
    });

    return () => unsub();
  }, []);

  // kirim pesan
  const send = async () => {
    if (!message.trim()) return;

    await addDoc(messagesRef, {
      text: message,
      user: username,
      image: null,
      createdAt: serverTimestamp(),
    });

    setMessage("");
  };

  // upload gambar

  const pickImage = async () => {
    ImagePicker.launchImageLibrary(
      {
        mediaType: "photo",
        includeBase64: true,
        maxWidth: 800,
        quality: 0.8,
      },
      async (response) => {
        if (response.didCancel || !response.assets) return;

        const img = response.assets[0];
        const mime = img.type ?? "image/jpeg";
        const base64String = `data:${mime};base64,${img.base64}`;

        try {
          await addDoc(messagesRef, {
            text: "",
            user: username,
            image: base64String,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          console.log("Upload gagal:", err);
        }
      }
    );
  };

  const renderItem = ({ item }: any) => (
    <View
      style={[
        styles.msgBox,
        item.user === username ? styles.myMsg : styles.otherMsg,
      ]}
    >
      <Text style={styles.sender}>{item.user}</Text>

      {item.text ? <Text>{item.text}</Text> : null}

      {item.image ? (
        <Image
          source={{ uri: item.image }}
          style={{ width: 200, height: 200, marginTop: 6, borderRadius: 8 }}
        />
      ) : null}
    </View>
  );

  if (loadingLocal) return null;

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
      />

      <View style={styles.inputRow}>
        <Button title="📷" onPress={pickImage} />
        <TextInput
          style={styles.input}
          placeholder="Ketik pesan..."
          value={message}
          onChangeText={setMessage}
        />
        <Button title="Kirim" onPress={send} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  msgBox: {
    padding: 10,
    marginVertical: 6,
    borderRadius: 6,
    maxWidth: "80%",
  },
  myMsg: { backgroundColor: "#c8e7ff", alignSelf: "flex-end" },
  otherMsg: { backgroundColor: "#eee", alignSelf: "flex-start" },
  sender: { fontWeight: "bold", fontSize: 12, marginBottom: 3 },
  inputRow: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  input: { flex: 1, borderWidth: 1, marginHorizontal: 10, padding: 8, borderRadius: 6 },
});
