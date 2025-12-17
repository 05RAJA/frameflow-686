import NewService from '../models/NewServiceModel.js';

export const createService = async (req, res, next) => {
  try {
    const service = new NewService(req.body);
    const savedService = await service.save();
    res.status(201).json({
      success: true,
      data: savedService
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
