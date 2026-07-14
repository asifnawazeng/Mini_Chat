const express = require("express");
const app = express();
const path = require("path")
const methodOverride = require("method-override")
const mongoose = require("mongoose");
const ExpressError = require("./ExpressError.js");

const Chat = require("./models/chat");
const { nextTick } = require("process");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));



main()
    .then(() => {
        console.log("connection successfull");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

// index route
app.get("/chats", async (req, res) => {
    const chats = await Chat.find();
    res.render("index", { chats });
});

// new route
app.get("/chats/new", (req, res) => {
    res.render("new");
})

// create route
app.post("/chats", (req, res) => {
    let { from, to, msg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    });

    newChat.save()
        .then((res) => {
            console.log("Chat inserted");
        }).catch((err) => {
            console.log(err);
        });

    res.redirect("/chats");
});

// New route show
app.get("/chats/:id", async (req, res, next) => {
    let { id } = req.params;
    const chat = await Chat.findById(id);
    if (!chat) {
        return next(new ExpressError(500, "chat not found"));
    }
    res.render("edit.ejs", { chat });
});

// edit route
app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit", { chat });
});

// update route
app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { msg } = req.body;

    await Chat.findByIdAndUpdate(id, { msg }, { eturnDocument: "after", runValidators: true });
    res.redirect("/chats");
});

// Destroy route
app.delete("/chats/:id", async (req, res) => {
    let { id } = req.params;

    await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});

app.get("/", (req, res) => {
    res.send("Welcome to Home Page");
});

// error handling middleware 
app.use((err, req, res, next) => {
    let { status = 500, message } = err;
    res.status(status).send(message);
});

app.listen(3000, () => {
    console.log("server is running on port 3000");
});