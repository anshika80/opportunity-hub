import Opportunity, { OPPORTUNITY_TYPES } from "../models/Opportunity.js";

export const createOpportunity = async (req, res) => {
  try {
    const {
      title,
      organization,
      type,
      category,
      location,
      deadline,
      description,
      applyLink,
    } = req.body;

    // Optional link must be a proper http or https address
    if (applyLink && !/^https?:\/\/\S+$/i.test(applyLink)) {
      return res
        .status(400)
        .json({ message: "Apply link must start with http:// or https://" });
    }

    const opportunity = await Opportunity.create({
      title,
      organization,
      type,
      category,
      location,
      deadline,
      description,
      applyLink,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Opportunity created successfully",
      opportunity,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((err) => err.message)
        .join(", ");
      return res.status(400).json({ message });
    }
    // Happens when a value cannot be converted, for example an invalid date
    if (error.name === "CastError") {
      return res.status(400).json({ message: `Invalid value for ${error.path}` });
    }
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Escape special characters so user input is treated as plain text in a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Return the value only if it is a string, otherwise an empty string
const getString = (value) => (typeof value === "string" ? value.trim() : "");

export const getOpportunities = async (req, res) => {
  try {
    const search = getString(req.query.search);
    const type = getString(req.query.type);
    const category = getString(req.query.category);
    const location = getString(req.query.location);
    const deadlineBefore = getString(req.query.deadlineBefore);
    const includeExpired = req.query.includeExpired === "true";

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);

    if (type && !OPPORTUNITY_TYPES.includes(type)) {
      return res.status(400).json({
        message: "Type must be one of: " + OPPORTUNITY_TYPES.join(", "),
      });
    }

    const filter = {};

    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [
        { title: regex },
        { organization: regex },
        { description: regex },
      ];
    }
    if (type) filter.type = type;
    if (category) {
      filter.category = new RegExp(`^${escapeRegex(category)}$`, "i");
    }
    if (location) {
      filter.location = new RegExp(escapeRegex(location), "i");
    }

    // Deadline rules: hide expired ones by default, and optionally set a latest date
    const deadlineFilter = {};
    if (!includeExpired) {
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);
      deadlineFilter.$gte = startOfToday;
    }
    if (deadlineBefore) {
      const date = new Date(deadlineBefore);
      if (Number.isNaN(date.getTime())) {
        return res.status(400).json({ message: "Invalid deadlineBefore date" });
      }
      deadlineFilter.$lte = date;
    }
    if (Object.keys(deadlineFilter).length > 0) {
      filter.deadline = deadlineFilter;
    }

    const [opportunities, total] = await Promise.all([
      Opportunity.find(filter)
        .sort({ deadline: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("createdBy", "name"),
      Opportunity.countDocuments(filter),
    ]);

    res.json({
      opportunities,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getOpportunityById = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id).populate(
      "createdBy",
      "name"
    );

    if (!opportunity) {
      return res.status(404).json({ message: "Opportunity not found" });
    }

    res.json({ opportunity });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid opportunity id" });
    }
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({ message: "Opportunity not found" });
    }

    // Only the user who created it can edit it
    if (opportunity.createdBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You can only edit your own opportunities" });
    }

    // Only these fields can be changed, and only if they were sent
    const allowedFields = [
      "title",
      "organization",
      "type",
      "category",
      "location",
      "deadline",
      "description",
      "applyLink",
    ];

    if (req.body.applyLink && !/^https?:\/\/\S+$/i.test(req.body.applyLink)) {
      return res
        .status(400)
        .json({ message: "Apply link must start with http:// or https://" });
    }

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        opportunity[field] = req.body[field];
      }
    });

    await opportunity.save();

    res.json({ message: "Opportunity updated successfully", opportunity });
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((err) => err.message)
        .join(", ");
      return res.status(400).json({ message });
    }
    if (error.name === "CastError") {
      return res.status(400).json({ message: `Invalid value for ${error.path}` });
    }
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({ message: "Opportunity not found" });
    }

    if (opportunity.createdBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You can only delete your own opportunities" });
    }

    await opportunity.deleteOne();

    res.json({ message: "Opportunity deleted successfully" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid opportunity id" });
    }
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};