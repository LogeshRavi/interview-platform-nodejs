// const interviewService = require("../services/interview.service.js");
import interviewService from "../services/interview.service.js";

export const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";

    const result = await interviewService.getAllInterviews({
      page,
      limit,
      search,
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getByCompany = async (req, res) => {
  try {
    const data = await interviewService.getByCompany(req.params.name);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const create = async (req, res) => {
  try {
    const data = await interviewService.createInterview(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getByUser = async (req, res) => {
  try {
    const data = await interviewService.getByUser(req.params.email);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const { email } = req.body;

    const deleted = await interviewService.deleteInterview(id, email);

    if (!deleted) {
      return res.status(403).json({ message: "Not allowed" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const toggleUpvote = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "UserId required" });
    }

    const result = await interviewService.toggleUpvoteService(id, userId);

    res.json({
      success: true,
      ...result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};