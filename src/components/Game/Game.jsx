import './Game.css';
import RobotCity1280 from '../../assets/images/main-robotcity-1280.avif';
import RobotCity1920 from '../../assets/images/main-robotcity-1920.avif';
import RobotCityFallback from '../../assets/images/main-robotcity-1920.webp';
import { useState, useEffect, useRef } from 'react';
import { getRobotCoords } from '../../firebase/useFirestore';
import { useNotification } from '../../notifications/NotificationProvider';
import { getRelativeCoords, isRobotAtCoords } from '../../utils/hitbox';
import ContextMenu from './ContextMenu';

const Game = ({ robots, robotHasBeenFound, gameEnd, onImageLoaded }) => {
  const [clickCoords, setClickCoords] = useState({
    x: 0,
    y: 0,
    relX: 0,
    relY: 0,
  });
  const [isContextMenuVisible, setIsContextMenuVisible] = useState(false);

  // Provides access to Image DOM element for width/height measurements when locating robots and displaying ContextMenu
  const imgRef = useRef();
  const gameRef = useRef();

  const Notification = useNotification();

  const toggleContextMenu = () => {
    setIsContextMenuVisible((prevStatus) => !prevStatus);
  };

  const contextMenuTrigger = (e) => {
    const rect = imgRef.current.getBoundingClientRect();
    const relativeCoords = getRelativeCoords(
      { x: e.clientX, y: e.clientY },
      rect
    );

    if (!isContextMenuVisible) {
      setClickCoords({
        x: e.pageX,
        y: e.pageY,
        ...relativeCoords,
      });
    }
    toggleContextMenu();
  };

  const searchRobotAtCoords = async (robot, coords) => {
    const robotCoords = await getRobotCoords(robot.id);
    if (!robotCoords) {
      Notification('error', 'Could not check that location. Try again!');
      toggleContextMenu();
      return;
    }

    if (isRobotAtCoords(coords, robotCoords)) {
      robotHasBeenFound(robot.id);
      Notification('success', `${robot.name} was found!`);
    } else {
      Notification('error', `That's not ${robot.name}... Keep looking!`);
    }
    toggleContextMenu();
  };

  useEffect(() => {
    // Handles images loaded from cache before React attached the onLoad handler
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      onImageLoaded();
    }
  }, [onImageLoaded]);

  useEffect(() => {
    if (robots.every((robot) => robot.hasBeenFound)) {
      gameEnd();
    }
  }, [robots, gameEnd]);

  return (
    <div className="game" ref={gameRef}>
      <picture>
        <source
          type="image/avif"
          srcSet={`${RobotCity1280} 1280w, ${RobotCity1920} 1920w`}
          sizes="(max-width: 1024px) 250vw, 100vw"
        />
        <img
          width="1920"
          height="2689"
          ref={imgRef}
          onClick={contextMenuTrigger}
          onLoad={onImageLoaded}
          className="main-robot-city"
          src={RobotCityFallback}
          alt="Robot City illustration. Click on the city to choose which robot you found."
          fetchpriority="high"
        />
      </picture>
      {isContextMenuVisible && (
        <ContextMenu
          gameSize={{
            x: gameRef.current.offsetWidth,
            y: gameRef.current.offsetHeight,
          }}
          robots={robots}
          clickCoords={clickCoords}
          searchRobotAtCoords={searchRobotAtCoords}
        />
      )}
    </div>
  );
};

export default Game;
