const Hourly = require("./HourlyData")
class WeatherData {
   latitude;
 longitude;
generationtime_ms;
  utc_offset_seconds;
 timezone;
timezone_abbreviation;
elevation;
  hourly_units;
   hourly;


constructor(data) {
   this.latitude = data.latitude;
   this.longitude = data.longitude;
   this.generationtime_ms = data.generationtime_ms;
   this.utc_offset_seconds = data.utc_offset_seconds;
   this.timezone = data.timezone;
   this.timezone_abbreviation = data.timezone_abbreviation;
   this.elevation = data.elevation;
   this.hourly_units = data.hourly_units;
   this.hourly = new Hourly(data.hourly);
 }

 toString() {
   return ``+this.hourly.toString();
 }
}
module.exports = new WeatherData();
