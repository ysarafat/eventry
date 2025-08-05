"use server";
import {
  createUser,
  findUserByCredentials,
  updateInterest,
} from "@/db/queries";
import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function registerUser(formdata) {
  const user = Object.fromEntries(formdata);
  // Ensure password is provided
  if (!user.password || typeof user.password !== "string") {
    throw new Error("Password is required and must be a string.");
  }

  // Hash the password
  const hashedPassword = bcrypt.hashSync(user.password, 10);

  // Replace plain password with hashed one
  const userWithHashedPassword = {
    ...user,
    password: hashedPassword,
  };

  await createUser(userWithHashedPassword);

  redirect("/login");
}

export async function performLogin(formData) {
  try {
    const credential = {};
    credential.email = formData.get("email");
    credential.password = formData.get("password");
    const found = await findUserByCredentials(credential);
    const matchingPassword = bcrypt.compareSync(
      credential.password,
      found.password
    );
    if (!matchingPassword) {
      throw new Error("Invalid credentials");
    }
    return found;
  } catch (error) {
    throw error;
  }
}

export async function addInterestedEvent(eventId, authId) {
  try {
    await updateInterest(eventId, authId);
  } catch (error) {
    throw error;
  }
  revalidatePath("/");
}
