import { replaceMongoIdInArray } from "@/utils/data-utils";

const { eventModel } = require("@/model/event-model");

export async function getAllEvents() {
  const allEvents = await eventModel.find().lean();

  return replaceMongoIdInArray(allEvents);
}
