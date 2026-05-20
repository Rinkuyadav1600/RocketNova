const Portfolio = require('../models/Portfolio');

exports.getPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findAll({ where: { is_visible: true } });
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
