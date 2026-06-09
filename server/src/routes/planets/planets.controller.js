const planets = require("../../models/planets.model.js");
// Better use return to make sure you won't be making res with more than one value, and to prevent express from complaining about the headers that are already been set, after you set it it's already locked in
function getAllPlanets(req, res) {
  return res.status(200).json(planets);
}
module.exports = {
  getAllPlanets,
};
