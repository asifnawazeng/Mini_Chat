const mongoose = require("mongoose");

const Chat = require("./models/chat");

main()
    .then(() => {
        console.log("connection successfull");
    })
    .catch((err) => {
        console.log("err occured");
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

let allChats = [
    {
        from: "Shams",
        to: "Saad",
        msg: "Give me my phone",
        created_at: new Date()
    },
    {
        from: "Sajawal",
        to: "Qasim",
        msg: "Give him there bat",
        created_at: new Date()
    },
    {
        from: "Nasuru",
        to: "Jan",
        msg: "Give me my phone",
        created_at: new Date()
    },
    {
        from: "Kashif",
        to: "Irfan",
        msg: "Brought tablets with you",
        created_at: new Date()
    },
    {
        from: "Afnan",
        to: "Saad",
        msg: "What's your name",
        created_at: new Date()
    },
    {
        from: "Huzifa",
        to: "Jahangir",
        msg: "Give the room key",
        created_at: new Date()
    }
];


Chat.insertMany(allChats);