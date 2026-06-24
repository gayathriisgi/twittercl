// pages/index.js
import { signOut, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import UsernameForm from "../components/UsernameForm";
import useUserInfo from "../hooks/useUserInfo";
import PostForm from "../components/PostForm";
import axios from "axios";
import PostContent from "../components/PostContent";
import Layout from "../components/Layout";
import { useRouter } from "next/router";
import Chat from "../components/Chat";  // Import the Chat component

export default function Home() {
  const { data: session } = useSession();
  const { userInfo, setUserInfo, status: userInfoStatus } = useUserInfo();
  const [posts, setPosts] = useState([]);
  const [idsLikedByMe, setIdsLikedByMe] = useState([]);
  const router = useRouter();

  // Function to fetch posts from API
  function fetchHomePosts() {
    axios.get("/api/posts").then((response) => {
      setPosts(response.data.posts);
      setIdsLikedByMe(response.data.idsLikedByMe);
    });
  }

  // Logout function
  const logout = async () => {
    setUserInfo(null);
    await signOut();
  };

  // Fetch posts when the component mounts
  useEffect(() => {
    fetchHomePosts();
  }, []);

  // Show loading state if user info is loading
  if (userInfoStatus === "loading") {
    return "Loading user info...";
  }

  // Redirect to UsernameForm if no username is set
  if (userInfo && !userInfo.username) {
    return <UsernameForm />;
  }

  // Redirect to login page if no user info
  if (!userInfo) {
    router.push("/login");
    return "Redirecting to login...";
  }

  // Render Home page with posts, chat, and logout button
  return (
    <Layout>
      <h1 className="text-lg font-bold p-4">Home</h1>

      {/* Post Form to create new posts */}
      <PostForm onPost={() => { fetchHomePosts(); }} />

      {/* Displaying Posts */}
      <div className="text-center p-4">
        {posts.length === 0 ? (
          "No posts available"
        ) : (
          posts.map((post) => (
            <div className="border-t border-twitterBorder p-5" key={post._id}>
              {post.parent && (
                <div>
                  <PostContent {...post.parent} />
                  <div className="relative h-8">
                    <div className="border-l-2 border-twitterBorder h-10 absolute ml-6 -top-4"></div>
                  </div>
                </div>
              )}
              <PostContent {...post} likedByMe={idsLikedByMe.includes(post._id)} />
            </div>
          ))
        )}
      </div>

      {/* Chat Component */}
      {userInfo && (
        <Chat
          currentUser={userInfo._id} // Assuming userInfo has _id, replace if necessary
          targetUser="s gayathri" // Replace with actual target user's ID
        />
      )}

      {/* Logout Button */}
      {userInfo && (
        <div className="p-5 text-center border-t border-twitterBorder">
          <button
            onClick={logout}
            className="bg-twitterWhite text-black px-5 py-2 rounded-full"
          >
            Logout
          </button>
        </div>
      )}
    </Layout>
  );
}