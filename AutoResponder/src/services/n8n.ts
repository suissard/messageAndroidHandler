import axios from 'axios';
import { useAppStore } from '../store/useAppStore';

interface MessageData {
  sender: string;
  message: string;
  appPackage: string;
}

export const analyzeMessageWithAI = async (data: MessageData) => {
  const webhookUrl = useAppStore.getState().webhookUrl;

  try {
    const response = await axios.post(webhookUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // n8n should return a JSON with the generated reply
    // Example: { "reply": "Hello, I am currently unavailable..." }
    if (response.data && response.data.reply) {
      return response.data.reply;
    }
    return null;
  } catch (error) {
    console.error('Error calling n8n webhook:', error);
    return null;
  }
};
