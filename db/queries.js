import {
  replaceMongoIdInArray,
  replaceMongoIdInObject,
} from "@/utils/data-utils";

const { eventModel } = require("@/model/event-model");

export async function getAllEvents() {
  const allEvents = await eventModel.find().lean();

  return replaceMongoIdInArray(allEvents);
}

export async function getEventById(id) {
  const event = await eventModel.findById(id).lean();

  return replaceMongoIdInObject(event);
}
