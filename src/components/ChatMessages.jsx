import {  useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';

function useAutoScroll(dependencies){

  const containerRef = useRef(null);


  useEffect(() => {
    const containerElem = containerRef.current;
    if(containerElem){
      containerElem.scrollTop = containerElem.scrollHeight
    }
  } , [dependencies])

  return containerRef;
}

export function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useAutoScroll([chatMessages]);
  return(
    <div className = "chat-message-container"
      ref = {chatMessagesRef}
    >
      {chatMessages.map((chatMessage) => {
        return(
          <ChatMessage
            message = {chatMessage.message} 
            sender = {chatMessage.sender}
            time = {chatMessages.time}
            key = {chatMessage.id}
          />
        );
      })}
    </div>
  );

}

export default ChatMessages