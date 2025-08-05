"use server";
import EmailTemplate from "@/components/email-template";
import {
  createUser,
  findUserByCredentials,
  getEventById,
  updateGoing,
  updateInterest,
} from "@/db/queries";
import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Resend } from "resend";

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

export async function addGoingEvent(eventId, user) {
  try {
    await sendEmail(eventId, user);
    await updateGoing(eventId, user.id);
  } catch (error) {
    throw error;
  }
  revalidatePath("/");
  redirect("/");
}

export async function sendEmail(eventId, user) {
  try {
    const event = await getEventById(eventId);
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: "noreply@noreply.yeasir.me",
      to: user?.email,
      subject: "Event Attendance Confirmation",
      react: EmailTemplate({ event, user }),
    });
  } catch (error) {
    throw error;
  }
}
