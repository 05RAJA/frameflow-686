import ConstructionProject from '../models/ConstructionProjectModel.js';

export const getAllProjects = async (req, res, next) => {
  try {
    const {
      status,
      city,
      state,
      tags,
      minBudget,
      maxBudget,
      startDateFrom,
      startDateTo,
      featured,
      sortBy = 'createdAt',
      order = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (city) filter['location.city'] = new RegExp(city, 'i');
    if (state) filter['location.state'] = new RegExp(state, 'i');
    if (featured !== undefined) filter.featured = featured === 'true';
    if (tags) filter.tags = { $in: tags.split(',').map(tag => tag.trim().toLowerCase()) };
    if (minBudget || maxBudget) {
      filter.budget = {};
      if (minBudget) filter.budget.$gte = Number(minBudget);
      if (maxBudget) filter.budget.$lte = Number(maxBudget);
    }
    if (startDateFrom || startDateTo) {
      filter.startDate = {};
      if (startDateFrom) filter.startDate.$gte = new Date(startDateFrom);
      if (startDateTo) filter.startDate.$lte = new Date(startDateTo);
    }

    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      ConstructionProject
        .find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      ConstructionProject.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      count: data.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data
    });
  } catch (err) {
    next(err);
  }
};
