import { useEffect, useCallback, useRef, useState } from 'react';
import NotificationIcons from './NotificationIcons';
import './Notification.css';

const Notification = ({ id, type, message, dispatch }) => {
  // Handles the width of a Display-time bar under notification box. Acts as a timer before notification disappears.
  const [barWidth, setBarWidth] = useState(0);

  // Boolean that controls slide-out animation triggering.
  const [isBarFull, setIsBarFull] = useState(false);

  // Timer refs so intervals/timeouts can be cleared on hover or unmount
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);

  const handleStartTimer = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setBarWidth((previousBarWidth) => {
        // When bar is not full, increases bar width 0.5% every 20ms (4s total)
        if (previousBarWidth < 100) {
          return previousBarWidth + 0.5;
        }
        return previousBarWidth;
      });
    }, 20);
  }, []);

  const handlePauseTimer = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  // Starts timer when Notification is rendered and cleans up when it unmounts
  useEffect(() => {
    handleStartTimer();
    return () => {
      handlePauseTimer();
      clearTimeout(timeoutRef.current);
    };
  }, [handleStartTimer, handlePauseTimer]);

  useEffect(() => {
    if (barWidth < 100) return;

    handlePauseTimer();
    setIsBarFull(true);
    timeoutRef.current = setTimeout(() => {
      dispatch({
        type: 'REMOVE_NOTIFICATION',
        id: id,
      });
    }, 500);

    return () => clearTimeout(timeoutRef.current);
  }, [barWidth, handlePauseTimer, dispatch, id]);

  return (
    <div
      onMouseEnter={handlePauseTimer}
      onMouseLeave={handleStartTimer}
      className={`notification-item ${type} ${
        isBarFull ? 'close-notification' : ''
      }`}
    >
      <div className="notification-body">
        <img src={NotificationIcons[type]} alt="" width="20" height="20" />
        <p>{message}</p>
      </div>
      <div className="bar" style={{ width: `${barWidth}%` }} />
    </div>
  );
};

export default Notification;
