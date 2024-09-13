import { validateRequest } from "@/auth";
import { PostEditor } from "@/components/posts/editor/PostEditor";
import Post from "@/components/posts/Post";
import TrendsSidebar from "@/components/TrendsSidebar";
import db from "@/lib/db";
import { postDataInclude } from "@/lib/types";

export default async function Home() {
  const { user } = await validateRequest();
  if (!user) return null;
  const posts = await db.post.findMany({
    include: postDataInclude,
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="flex w-full min-w-0 gap-5">
      <div className="w-full min-w-0 space-y-5">
        <PostEditor />
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
      <TrendsSidebar />
    </main>
  );
}
