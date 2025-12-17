import Project from '../models/ProjectModel.js';

export const getFeaturedProjects = async (_req, res, next) => {
  try {
    const projects = await Project
      .find({ featured: true })
      .sort({ order: 1, createdAt: -1 })
      .select('title description imageUrl projectUrl tags')
      .limit(6)
      .lean();

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (err) {
    next(err);
  }
};
