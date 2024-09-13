"use server";

import { validateRequest } from "@/auth";
import db from "@/lib/db";
import { createPostSchema } from "@/schemas/validation";

export const submitPost = async (input: string) => {
  const { user } = await validateRequest();
  if (!user) throw Error("Unauthorized");

  const { content } = createPostSchema.parse({ content: input });

  await db.post.create({
    data: {
      content,
      userId: user.id,
    },
  });
};
