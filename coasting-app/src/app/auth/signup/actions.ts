"use server";

import { lucia } from "@/auth";
import prisma from "@/lib/prisma";
import { registerSchema, RegisterValues } from "@/schemas/validation";
import { hash } from "@node-rs/argon2";
import { generateIdFromEntropySize } from "lucia";
import { isRedirectError } from "next/dist/client/components/redirect";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signUp(
  credentials: RegisterValues,
): Promise<{ error: string }> {
  try {
    const { username, email, password } = registerSchema.parse(credentials);

    const hashedPassword = await hash(password, {
      memoryCost: 19456,
      timeCost: 2,
      outputLen: 32,
      parallelism: 1,
    });

    const userId = generateIdFromEntropySize(10);

    const existingUsername = await prisma.user.findFirst({
      where: {
        username: {
          equals: username,
          mode: "insensitive",
        },
      },
    });

    if (existingUsername) {
      return { error: "Username already taken" };
    }

    const existingEmail = await prisma.user.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
    });

    if (existingEmail) {
      return { error: "Email already in use" };
    }

    await prisma.user.create({
      data: {
        id: userId,
        username: username,
        displayName: username,
        email: email,
        passwordHash: hashedPassword,
      },
    });

    // Lucia auth creating the session and sessionCookie
    const session = await lucia.createSession(userId, {});
    const sessionCookie = await lucia.createSessionCookie(session.id);
    cookies().set(
      sessionCookie.name,
      sessionCookie.value,
      sessionCookie.attributes,
    );

    return redirect("/");
  } catch (error) {
    // If error is redirect error, throw error to be redirected.
    if (isRedirectError(error)) {
      throw error;
    }

    console.log(error);
    return {
      error: "Something went wrong, please try again.",
    };
  }
}
