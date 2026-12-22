import './ContextMenu.css';

const ContextMenu = ({
  gameSize,
  robots,
  clickCoords,
  searchRobotAtCoords,
}) => {
  const lostRobots = robots.filter((robot) => !robot.hasBeenFound);

  // Handles limits for translate transformations in CSS (prevents ContextMenu going outside of main image)
  const contextMenuStyle = {
    '--click-x': `${clickCoords.x}px`,
    '--click-y': `${clickCoords.y}px`,
    '--imgWidth': `${gameSize.x}px`,
    '--imgHeight': `${gameSize.y}px`,
  };

  return (
    <ul className="context-menu" style={contextMenuStyle}>
      {lostRobots.map((robot) => (
        <li key={robot.id}>
          <button
            type="button"
            className="context-menu__item"
            onClick={() => {
              searchRobotAtCoords(robot, clickCoords);
            }}
          >
            <img src={robot.picture} alt="" width="60" height="60" />
            <span>{robot.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ContextMenu;
