import React, { useEffect, useState } from 'react';
import { useAppContext } from './AppContext';

export default function Test() {
    const { NotificationSocket } = useAppContext();
    const [Message, setMessage] = useState(null);

    useEffect(() => {
        const handleReceiveMessage = (message) => {
            console.log(message);
            setMessage(message);
        };

        NotificationSocket.on("recieve", handleReceiveMessage);

        return () => {
            NotificationSocket.off("recieve", handleReceiveMessage);
        };
    }, [NotificationSocket]);

    return (
        <div>
            <button onClick={() => {
                NotificationSocket.emit("message", "hello");
            }}>Send Hello</button>
            
            {Message && <div>{Message}</div>}
        </div>
    );
}
