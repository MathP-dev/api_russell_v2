const { handleResponse, handleError } = require('../utils/controllerUtils');
const catwayService = require('../services/catwayService');

// Create a new catway
exports.createCatway = async (req, res) => {
  try {
    const catway = await catwayService.createCatway(req.body);
    handleResponse(res, req, catway, '/catways', 201);
  } catch (error) {
    handleError(res, req, error, 'Erreur lors de la création du catway');
  }
};

// Get all catways
exports.getAllCatways = async (req, res) => {
  try {
    const catways = await catwayService.getAllCatways();
    res.json(catways);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a specific catway by ID
exports.getCatwayById = async (req, res) => {
  try {
    const catway = await catwayService.getCatwayById(req.params.id);
    if (!catway) {
      return res.status(404).json({ error: 'Catway not found' });
    }
    res.json(catway);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a catway by ID
exports.updateCatway = async (req, res) => {
  try {
    const catway = await catwayService.updateCatway(req.params.id, req.body);
    if (!catway) {
      return res.status(404).json({ error: 'Catway not found' });
    }
    res.json(catway);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a catway by ID
exports.deleteCatway = async (req, res) => {
  try {
    const catway = await catwayService.deleteCatway(req.params.id);
    if (!catway) {
      return res.status(404).json({ error: 'Catway not found' });
    }
    res.json({ message: 'Catway deleted successfully', catway });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};