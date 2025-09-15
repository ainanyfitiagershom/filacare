const getImagePrefix = () => {
  return process.env.NODE_ENV === "production"
    ? "/FilaCare/"
    : "";
};

export { getImagePrefix };
 
