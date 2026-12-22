// Converts viewport (client) coordinates into 0-1 coordinates relative to an image's rect
export const getRelativeCoords = (clientCoords, rect) => ({
  relX: (clientCoords.x - rect.left) / rect.width,
  relY: (clientCoords.y - rect.top) / rect.height,
});

// Checks whether relative click coordinates fall inside a robot's hitbox
export const isRobotAtCoords = (relativeCoords, robotCoords) => {
  const isRobotAtX =
    Math.abs(relativeCoords.relX - robotCoords.relX) < robotCoords.marginX;
  const isRobotAtY =
    Math.abs(relativeCoords.relY - robotCoords.relY) < robotCoords.marginY;
  return isRobotAtX && isRobotAtY;
};
