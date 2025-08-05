import { userModel } from "@/model/user-model";
import {
  replaceMongoIdInArray,
  replaceMongoIdInObject,
} from "@/utils/data-utils";
import mongoose from "mongoose";

const { eventModel } = require("@/model/event-model");

export async function getAllEvents(query) {
  let allEvents = [];
  if (query) {
    const regex = new RegExp(query, "i");
    allEvents = await eventModel
      .find({
        $or: [
          { name: { $regex: regex } },
          { description: { $regex: regex } },
          { location: { $regex: regex } },
        ],
      })
      .lean();
  } else {
    allEvents = await eventModel.find().lean();
  }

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

export async function updateInterest(eventId, authId) {
  const event = await eventModel.findById(eventId);
  if (event) {
    const foundUsers = event.interested_ids.find(
      (id) => id.toString() === authId
    );
    if (foundUsers) {
      event.interested_ids.pull(new mongoose.Types.ObjectId(authId));
      await event.save();
    } else {
      event.interested_ids.push(new mongoose.Types.ObjectId(authId));
      await event.save();
    }
    event.save();
  }
}

export async function updateGoing(eventId, authId) {
  const event = await eventModel.findById(eventId);
  event.going_ids.push(new mongoose.Types.ObjectId(authId));
  await event.save();
}
