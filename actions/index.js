"use server";
import { db } from "@/lib/db";
import { users } from "@/schema";
import { eq } from "drizzle-orm"; //eq=equal
import { revalidatePath } from "next/cache";

//create new user

export async function createUser(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  try {
    await db.insert(users).values({ name, email });
  } catch (err) {
    console.log(err);
    return { error: "User already exists" };
  }
  revalidatePath("/");

  return {
    success: true,
  };
}

export async function getAllUsers() {
  const data = await db.select().from(users);

  return data || [];
}

export async function getUserById(id) {
  const user = await db.select().from(users).where(eq(users.id, id));
  return user[0];
}

export async function updateUser(id, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const isActive = formData.get("isActive") === "on";
  await db
    .update(users)
    .set({ name, email, isActive, updatedAt: new Date() })
    .where(eq(users.id, id));
  revalidatePath("/");
  return {
    success: true,
    message: "User updated successfully",
  };
}

export async function deleteUser(id) {
  await db.delete(users).where(eq(users.id, id));
  revalidatePath("/");
  return {
    success: true,
    message: "User deleted successfully",
  };
}
