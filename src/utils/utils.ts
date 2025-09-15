const getImagePrefix = () => {
  return process.env.NODE_ENV === "production"
    ? "/Public/"
    : "";
};

export { getImagePrefix };
 
