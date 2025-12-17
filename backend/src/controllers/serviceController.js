import Service from '../models/ServiceModel.js';

export const getAllServices = async (req, res, next) => {
  try {
    const {
      category,
      tags,
      active = 'true',
      sortBy = 'order',
      order = 'asc',
      page = 1,
      limit = 20
    } = req.query;

    const filter = {};

    if (category) filter.category = category;
    if (active !== undefined) filter.active = active === 'true';
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
      filter.tags = { $in: tagArray };
    }

    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      Service
        .find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Service.countDocuments(filter)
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
