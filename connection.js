const moongoose = require("mongoose");
async function connectMongoDB(url) {
    return moongoose.connect(url);
}
        

module.exports= {
    connectMongoDB,
}