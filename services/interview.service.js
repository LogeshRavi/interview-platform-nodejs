import Interview from "../models/Interview.js";
import redis from "../utils/redis.js";

export const getAllInterviews = async ({ page, limit, search }) => {
  // 🔥 GET VERSION
  let version = "1";

  try {
    version = (await redis.get("interviews:version")) || "1";
  } catch (err) {
    console.log("Version fetch failed");
  }

  // 🔥 IMPORTANT: include version
  const cacheKey = `interviews:v${version}:${page}:${limit}:${search}`;

  // ✅ Cache check
  try {
    const cached = await redis.get(cacheKey);
    if (cached) {
      console.log("Cache HIT ⚡");
      return cached;
    }
  } catch (err) {
    console.log("Redis not available");
  }

  console.log("Fetching from DB");

  const skip = (page - 1) * limit;

  let filter = { isDeleted: false };

  if (search) {
    filter.company = { $regex: search, $options: "i" };
  }

  const data = await Interview.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Interview.countDocuments(filter);

  const result = {
    data,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };

  // ✅ Store cache
  try {
    await redis.set(cacheKey, result, { ex: 60 });
  } catch (err) {
    console.log("Cache store skipped");
  }

  return result;
};

const getByCompany = async (company) => {
  return await Interview.find({
    company: { $regex: company, $options: "i" },
  }).sort({ createdAt: -1 });
};

const createInterview = async (data) => {
  return await Interview.create(data);
};

export const getByUser = async (email) => {
  return await Interview.find({
    "createdBy.email": email,
  }).sort({ createdAt: -1 });
};

export const deleteInterview = async (id, email) => {
  return await Interview.findOneAndUpdate(
    {
      _id: id,
      "createdBy.email": email,
    },
    {
      isDeleted: true,
    },
    { new: true },
  );
};

export const toggleUpvoteService = async (interviewId, userId) => {
  if (!userId) throw new Error("UserId missing");

  const interview = await Interview.findById(interviewId);

  if (!interview) {
    throw new Error("Interview not found");
  }

  const alreadyUpvoted = interview.upvotedBy.includes(userId);

  if (alreadyUpvoted) {
    interview.upvotes = Math.max(0, interview.upvotes - 1);
    interview.upvotedBy = interview.upvotedBy.filter((id) => id !== userId);
  } else {
    interview.upvotes += 1;
    interview.upvotedBy.push(userId);
  }

  await interview.save();

  // ✅ SAFE CACHE CLEAR
  try {
    try {
      const currentVersion =
        (await redis.get("interviews:version")) || "1";

      await redis.set("interviews:version", parseInt(currentVersion) + 1);
    } catch (err) {
      console.log("Cache version update failed", err);
    }
  } catch (err) {
    console.log("Cache clear failed", err);
  }

  return {
    upvotes: interview.upvotes,
    upvoted: !alreadyUpvoted,
  };
};

export default {
  getAllInterviews,
  getByCompany,
  createInterview,
  getByUser,
  deleteInterview,
  toggleUpvoteService,
};
