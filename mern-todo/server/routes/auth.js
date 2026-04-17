const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = require("express").Router();

router.post("/register",  async (req, res) => {
    try {
        const {username, password} = req.body;
        const existingUsername = await User.findOne({username});
        if(existingUsername) {
            res.status(400).json("Tài khoản đã tồn tại");
        }
        const hash = await bcrypt.hash(password,10);
        const user = new User({ username, password: hash});
        await user.save();
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "1h" });
        res.json({ token, username: user.username });

    } catch {
        res.status(400).json({error: "Lỗi khi đăng kí"});
    }
})

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (user && await bcrypt.compare(password, user.password)) {
    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "1h" });

    // 🐢 Delay phản hồi 3 giây
    return setTimeout(() => {
      res.json({ token, username: user.username });
    }, 2000);
  }

  // Nếu sai username/password → gửi lỗi luôn
  return res.status(400).json({ message: "Username hoặc password không hợp lệ" });
});


module.exports = router;