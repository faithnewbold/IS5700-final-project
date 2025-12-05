const Trainer = require("../models/trainer-model");

exports.getTrainers = async (req, res, next) => {
  try {
    const trainers = await Trainer.find();

    res.render("trainers", {
      pageTitle: "Trainers",
      pageClass: "trainers-page",
      trainers,
    });

  } catch (error) {
    console.error(error);
    const customError = new Error("Unable to retrieve trainers.");
    next(customError);
  }
};

exports.getTopTrainersById = async (limit) => {
  try {
      return await Trainer.find().sort({_id: 1}).limit(limit);
  } catch (error) {
    console.error(error);
    const customError = new Error("Unable to retrieve trainers by id.");
    next(customError);
  }
};
