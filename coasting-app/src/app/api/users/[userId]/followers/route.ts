import { validateRequest } from "@/auth";
import db from "@/lib/db";
import { FollowerInfo } from "@/lib/types";

/**
 * Handles the GET request to retrieve the followers of a user.
 *
 * @param req - The incoming request object.
 * @param params - An object containing route parameters.
 * @param params.userId - The ID of the user whose followers are being requested.
 * @returns A JSON response containing the number of followers and whether the logged-in user follows the specified user.
 * @throws 401 Unauthorized - If the user is not logged in.
 * @throws 404 Not Found - If the specified user does not exist.
 * @throws 500 Internal Server Error - If an unexpected error occurs during the request processing.
 */
export async function GET(
  req: Request,
  { params: { userId } }: { params: { userId: string } },
) {
  try {
    const { user: loggedInUser } = await validateRequest();

    if (!loggedInUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        followers: {
          where: {
            followerId: loggedInUser.id,
          },
          select: {
            followerId: true,
          },
        },
        _count: {
          select: {
            followers: true,
          },
        },
      },
    });

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const data: FollowerInfo = {
      followers: user._count.followers,
      isFollowedByUser: !!user.followers.length,
    };

    return Response.json(data);
  } catch (error) {
    console.log(error);
    return Response.json({ error: "Internal server error." }, { status: 500 });
  }
}

/**
 * Handles the POST request to follow a user.
 *
 * @param req - The request object containing the details of the request.
 * @param params - An object containing route parameters.
 * @param params.userId - The ID of the user to be followed.
 * 
 * @returns A Response object indicating the result of the operation.
 *          - Returns a 401 status with an error message if the user is unauthorized.
 *          - Returns a 200 status if the follow operation is successful.
 *          - Returns a 500 status with an error message in case of an internal server error.
 */
export async function POST(
  req: Request,
  { params: { userId } }: { params: { userId: string } },
) {
  try {
    const { user: loggedInUser } = await validateRequest();

    if (!loggedInUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db.follow.upsert({
      where: {
        followerId_followingId: {
          followerId: loggedInUser.id,
          followingId: userId,
        },
      },
      create: {
        followerId: loggedInUser.id,
        followingId: userId,
      },
      update: {},
    });

    // return Response.json({ success: "Followed user" }, { status: 200 });
    return new Response();
  } catch (error) {
    console.log(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

/**
 * Handles the DELETE request to remove a follower from a user's followers list.
 *
 * @param req - The incoming request object.
 * @param params - An object containing route parameters.
 * @param params.userId - The ID of the user whose follower is to be removed.
 * @returns A Response object indicating the result of the operation.
 * 
 * @throws {Response} 401 - Unauthorized if the user is not logged in.
 * @throws {Response} 500 - Internal server error if an unexpected error occurs.
 */
export async function DELETE(
  req: Request,
  { params: { userId } }: { params: { userId: string } },
) {
  try {
    const { user: loggedInUser } = await validateRequest();

    if (!loggedInUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db.follow.deleteMany({
      where: {
        followerId: loggedInUser.id,
        followingId: userId,
      },
    });

    return new Response();
  } catch (error) {
    console.log(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
