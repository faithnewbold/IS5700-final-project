const Event = require("../models/event-model");

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({date: 1});

    const formattedEvents = events.map((event) => ({
      ...event.toJSON(),
      formattedDate: new Date(event.date).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
      }),
    }));

    res.render("events", {
      pageTitle: "Events",
      pageClass: "events-page",
      events: formattedEvents,
    });
  } catch (error) {
    console.error(error);
    const customError = new Error("Unable to retrieve events.");
    next(customError);
  }
};
