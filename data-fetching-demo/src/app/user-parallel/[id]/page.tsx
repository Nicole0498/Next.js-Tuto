import { resolve } from "path";

type Post = {
    userId: number;
    id: number;
    title: string;
    body: string;
};

type Comment = {
    userId: number;
    id: number;
    body: string;
};

async function getUserPosts(userId: string) {
    await new Promise((resolve) => setTimeout(resolve,1000))
    const res = await fetch(
        `https://dummyjson.com/posts?limit=10&userId=${userId}`
    );
    const data = await res.json();
    return data.posts;
}

async function getUserComments(userId: string) {
    await new Promise((resolve) => setTimeout(resolve,1000))
    const res = await fetch(
        `https://dummyjson.com/comments?limit=10&userId=${userId}`
    );
    const data = await res.json();
    return data.comments;
}

export default async function UserProfile({params}:{params: Promise<{ id: string}> }){
    const {id} = await params;

    const postsData = getUserPosts(id);
    const commentsData = getUserComments(id);

    const [posts, comments] = await Promise.all([postsData, commentsData]);
    

    return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-8">User Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Posts</h2>
          <div className="space-y-4">
            {posts.map((post: Post) => (
              <div key={post.id} className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-lg font-bold mb-3 text-gray-800 leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Comments</h2>
          <div className="space-y-4">
            {comments.map((comment: Comment) => (
              <div key={comment.id} className="bg-white shadow-md rounded-lg p-6">
                <p className="text-gray-700">{comment.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

}