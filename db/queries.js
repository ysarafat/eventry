import { userModel } from "@/model/user-model";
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

export async function createUser(data) {
  const event = await userModel.create(data);

  return replaceMongoIdInObject(event);
}

export async function findUserByCredentials(credentials) {
  const user = await userModel.findOne({ email: credentials.email }).lean();
  if (user) {
    return replaceMongoIdInObject(user);
  }
  return null;
}
