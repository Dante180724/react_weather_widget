import {useState, useEffect} from 'react'

export default function internetConnectionStatus() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        function updateStatus() {
            setIsOnline(navigator.onLine);
        }
        window.addEventListener("online", updateStatus)
        window.addEventListener("offline", updateStatus)
    
    return () => {
         window.removeEventListener("online", updateStatus)
        window.removeEventListener("offline", updateStatus)
    };
    }, []);

    return isOnline;
}