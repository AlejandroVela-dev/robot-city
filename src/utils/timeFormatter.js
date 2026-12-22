// Formats milliseconds as MM:SS:mmm without depending on the local timezone
const timeFormatter = (time) => {
  const ms = Math.floor(time % 1000);
  const totalSeconds = Math.floor(time / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}:${ms.toString().padStart(3, '0')}`;
};

export default timeFormatter;
