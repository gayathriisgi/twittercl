// pages/api/follow.js
import Follow from "../../models/Follow";  // Follow model for MongoDB

const handler = async (req, res) => {
  if (req.method === "POST") {
    // Follow a user
    const { followerId, followingId } = req.body;

    const newFollow = new Follow({
      follower: followerId,
      following: followingId,
    });

    await newFollow.save();
    res.status(200).json({ message: "Followed successfully" });
  } else if (req.method === "DELETE") {
    // Unfollow a user
    const { followerId, followingId } = req.body;

    await Follow.deleteOne({ follower: followerId, following: followingId });
    res.status(200).json({ message: "Unfollowed successfully" });
  }
};

export default handler;