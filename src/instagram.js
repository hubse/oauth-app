import axios from "axios";
import qs from "qs";

export const instagramAuth = (req, res) => {
  const authUrl =
    `https://api.instagram.com/oauth/authorize` +
    `?client_id=${process.env.INSTAGRAM_CLIENT_ID}` +
    `&redirect_uri=${process.env.INSTAGRAM_REDIRECT_URI}` +
    `&scope=user_profile,user_media` +
    `&response_type=code`;

  res.redirect(authUrl);
};

export const instagramCallback = async (req, res) => {
  const code = req.query.code;

  try {
    // 1) Exchange code for short-lived token
    const shortTokenRes = await axios.post(
      "https://api.instagram.com/oauth/access_token",
      qs.stringify({
        client_id: process.env.INSTAGRAM_CLIENT_ID,
        client_secret: process.env.INSTAGRAM_CLIENT_SECRET,
        grant_type: "authorization_code",
        redirect_uri: process.env.INSTAGRAM_REDIRECT_URI,
        code
      }),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
      }
    );

    const shortToken = shortTokenRes.data.access_token;
    const userId = shortTokenRes.data.user_id;

    // 2) Exchange short → long-lived
    const longTokenRes = await axios.get(
      `https://graph.instagram.com/access_token` +
        `?grant_type=ig_exchange_token` +
        `&client_secret=${process.env.INSTAGRAM_CLIENT_SECRET}` +
        `&access_token=${shortToken}`
    );

    const longToken = longTokenRes.data.access_token;

    // 3) Fetch user data
    const userRes = await axios.get(
      `https://graph.instagram.com/${userId}` +
        `?fields=id,username,account_type` +
        `&access_token=${longToken}`
    );

    // 4) Fetch media list
    const mediaRes = await axios.get(
      `https://graph.instagram.com/me/media` +
        `?fields=id,media_type,media_url,caption,thumbnail_url,permalink` +
        `&access_token=${longToken}`
    );

    res.json({
      message: "Instagram Access Granted",
      user: userRes.data,
      media: mediaRes.data,
      access_token: longToken
    });

  } catch (error) {
    console.error("Instagram OAuth Error:", error.response?.data || error);
    res.status(500).send("Instagram authentication failed");
  }
};
