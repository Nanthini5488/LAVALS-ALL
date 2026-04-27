
module.exports = (req, res, next) => {
  req.user = { id: "661111111111111111111111" }; // dummy user id
  next();
};