class MenuService {
  async getMenuByCategory(category) {
    const { MenuItem } = require('../models');
    return await MenuItem.find({ category, available: true });
  }

  async searchMenu(query) {
    const { MenuItem } = require('../models');
    return await MenuItem.find({
      name: { $regex: query, $options: 'i' },
      available: true
    });
  }
}

module.exports = new MenuService();