import dayjs from 'dayjs';
import robotimage from '../assets/robot.png'
import userimage from '../assets/user.png'

export function ChatMessage({ message , sender, time}){
  // const message = props.message;
  // const sender = props.sender;
  // const { message, sender } = props;

  /* if(sender === "robot"){
    return(
      <div>
        <img src="robot.png" width="20"></img>
        {message}
      </div>
    );
  } */


  return(
    <div className = {sender === "user" ? 'chat-message-user' : 'chat-message-robot'}
    >
      {sender === "robot" && (
        <img src={robotimage} className = "chat-message-profile"></img>
      )}
      <div className = "chat-message-text">
        {message}
        {time && (
          <div className='chat-message-time'>
            {dayjs(time).format('h:mma')}
          </div>
        )}
      </div>{sender === "user" && (
        <img src={userimage} className = "chat-message-profile"></img>
      )}
    </div>
  );
}