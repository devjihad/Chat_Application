import Leftside from '../../Component/Leftside/Leftside';
import Chatbox from '../../Component/Chatbox/Chatbox';
import Rightside from '../../Component/Rightside/Rightside';
import './chat.css'
const Chat = () => {
    return (
        <div className='grid grid-cols-4 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 h-screen chat'>
            <Leftside />
            <Chatbox />
            <Rightside />
        </div>
    );
};

export default Chat;