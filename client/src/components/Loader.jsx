/**
 * Loader Component
 * Animated loading spinner with optional message
 */
const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="loader-container" id="loader">
      <div className="loader"></div>
      <p className="loader-text">{message}</p>
    </div>
  );
};

export default Loader;
