import dayjs from 'dayjs';
import { useState,  } from 'react'
import { chatbot } from 'supersimpledev'
import lodingimage from '../assets/loading-spinner.gif'

export function ChatInput({ chatMessages , setChatMessages}){

  const [inputText, setInputText] = useState('')
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event){
    setInputText(event.target.value);
  }

  async function sendMessage(){

    if (isLoading || inputText === '') {
      return;
    }

    setIsLoading(true);

    setInputText(' ');

    const newChatMessages = [
      ...chatMessages,
      {
        message : inputText,
        sender : "user",
        id : crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ]
    
    setChatMessages([
      ...newChatMessages,
      {
        message: <img src={lodingimage} 
        className = "img-loading"/>,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    const response = await chatbot.getResponseAsync(inputText)

    setChatMessages([
      ...newChatMessages,
      {
        message : response,
        sender : "robot",
        id : crypto.randomUUID(),
        time : dayjs().valueOf()

      }
    ]);
    

    

    setIsLoading(false);
  }

  function handleKeyDown(event){
    if (event.key === 'Enter'){
      sendMessage();
    }else if(event.key === 'Escape') {
      setInputText(' ');
    }
  }
  return(
    <div
      className = "chat-input-container"
    >
      <input 
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange = {saveInputText}
        value = {inputText}
        className = "chat-input"
        onKeyDown = {handleKeyDown} 
      />
      <button
        onClick = {sendMessage}
        className = "send-message"
      >Send</button> 
    </div>
  );
}