
const ApiError=require('../error/ApiError')



class weather_controller {

 async get_weather(req, res) {
         return res.json({description: "get weather"})
 }}




module.exports = new weather_controller()
