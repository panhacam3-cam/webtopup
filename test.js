const botToken = '7465929623:AAEnwZ-ZGghxlNt9kaLmfAswPIcsAz3pc98';
const chatId = '-1002411846319';
const message = '<code>'  + 847939236 + ' ' + 10608 + ' ' + 86 + '</code>';
sendTelegramMessage(botToken, chatId, message);

function sendTelegramMessage(botToken, chatId, message) {
  const telegramApiUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

  fetch(telegramApiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: 'HTML'
    }),
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log('Telegram message sent successfully:', data);
    })
    .catch(error => {
      console.error('Error sending Telegram message:', error);
    });
}