import PortfolioProject from '../models/PortfolioProjectModel.js';

export const createProject = async (req, res, next) => {
  try {
    const project = new PortfolioProject(req.body);
    const savedProject = await project.save();
    res.status(201).json({
      success: true,
      data: savedProject
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    next(err);
  }
};
