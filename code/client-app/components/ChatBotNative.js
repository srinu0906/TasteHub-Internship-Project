import React, { useState, useContext, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
import Markdown from 'react-native-markdown-display';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ChatBotNative = ({ isOpen, onClose }) => {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text:
        `Hey ${user?.userName || 'there'}👋 I'm TasteBot! Ask me for categories like 'biriyani', 'meals', 'veg', or about restaurants. I can even add/remove items from your cart 🍽️`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  const userId = user?._id;
  const N8N_URL = 'https://vakada2004.app.n8n.cloud/webhook/tastebot';

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    try {
      setLoading(true);
      const res = await axios.post(N8N_URL, {
        userId,
        message: userMsg.text,
      });

      const botReply =
        res.data?.data || res.data?.response || "Hmm 🤔 I couldn't get that from TasteBot.";

      setMessages((prev) => [...prev, { from: 'bot', text: String(botReply) }]);
    } catch (err) {
      console.error('TasteBot Error:', err);
      setMessages((prev) => [
        ...prev,
        { from: 'bot', text: '⚠️ I ran into a problem contacting TasteBot.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  }, [messages, isOpen]);

  if (!user) return null;

  if (!user) return null;
  if (!isOpen) return null;

  return (
    <View style={styles.overlayContainer} pointerEvents="box-none">
      <View
        style={styles.window}
        onStartShouldSetResponderCapture={() => true}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>TasteBot</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.close}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.body}
          ref={scrollRef}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator
        >
          {messages.map((m, i) => (
            <View key={i} style={[styles.msg, m.from === 'user' ? styles.user : styles.bot]}>
              {m.from === 'bot' ? (
                <Markdown style={markdownStyles}>{m.text}</Markdown>
              ) : (
                <Text style={styles.msgText}>{m.text}</Text>
              )}
            </View>
          ))}
          {loading && (
            <View style={[styles.msg, styles.bot]}>
              <Text style={styles.msgText}>⌛ Thinking...</Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Type your message..."
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
          <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
            <Text style={styles.sendText}>➤</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  toggle: {
    marginLeft: 'auto',
  },
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
  },
  window: {
    position: 'absolute',
    right: 20,
    // bottom: 90,
    top: 80,
    width: 320,
    height: 420,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
    overflow: 'hidden',
    zIndex: 1000,
  },
  header: {
    backgroundColor: '#e63946',
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontWeight: 'bold' },
  close: { color: '#fff', fontSize: 16 },
  body: { flex: 1, padding: 10 },
  msg: {
    marginVertical: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    maxWidth: '80%',
  },
  user: {
    alignSelf: 'flex-end',
    backgroundColor: '#e0f7fa',
  },
  bot: {
    alignSelf: 'flex-start',
    backgroundColor: '#fce4ec',
  },
  msgText: { color: '#000' },
  inputRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    alignItems: 'center',
    marginTop: 5,
  },
  input: { flex: 1, padding: 10 },
  sendBtn: { paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#e63946' },
  sendText: { color: '#fff', fontWeight: 'bold' },
});

const markdownStyles = {
  body: { color: '#000' },
  text: { color: '#000' },
  heading1: { color: '#000' },
  heading2: { color: '#000' },
  bullet_list: { color: '#000' },
  ordered_list: { color: '#000' },
  code_block: { backgroundColor: '#f6f8fa', padding: 8, borderRadius: 6, color: '#000' },
  fence: { backgroundColor: '#f6f8fa', padding: 8, borderRadius: 6 },
  link: { color: '#1b95e0' },
};

export default ChatBotNative;
