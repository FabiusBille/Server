require('dotenv').config()
const { Client } = require('pg');
const {weatherdb,forecastH} = require('../Server/models/moddels')
const express = require("express")
//const Hourly = require("./WeatherData")
//const { json2xml } require ('xml-js');
const {
    Temporal
} = require('proposal-temporal');
const {
    DOMParser
} = require('xmldom')
const XMLHttpRequest = require("xmlhttprequest").XMLHttpRequest;
const sequelize = require('./bd')
const https = require('https');

const fs = require('fs');

const options = {
    key: fs.readFileSync('../Server/key.pem'),
    cert: fs.readFileSync('../Server/cert.pem')
};
var nums="";
const errorHandler = require('./middleware/errorHandler')
const port = process.env.port || 8080
var cors = require("cors")
var calls = 0;
const modules = require('./models/moddels')
const app = express()
app.use(cors())
app.use(express.json())

const WeatherController = require('./controllers/weather_controller')
app.get('/get_weather', WeatherController.get_weather)
app.options = options;
app.use(errorHandler)

const start = async () => {

    try {var nums="";
        console.log('all ok')
        await sequelize.authenticate()

        await sequelize.sync()
        https.createServer(options, app).listen(8080);

        console.log('all ok')


    } catch (e) {
        console.log(e)
        console.log('sorry')
    }
    setTimeout(getdata, 100);
}

function getdata() {
//    watchstation();
//weatherforecast();
whatinbd();
    console.log('getting data')
    setTimeout(getdata, 3600000);
}

function weatherforecast() {

console.log('weather_started  ')
    if (calls == 100)
        return ("no weather dude")
    calls += 1;
    let xhr2 = new XMLHttpRequest();
    xhr2.open('GET', 'https://api.open-meteo.com/v1/forecast?latitude=53.9&longitude=27.5667&hourly=weather_code&timezone=Europe%2FMoscow&forecast_days=1', true);

nums="";
    xhr2.send();
    xhr2.onload =  function() {
        if (xhr2.status != 200) {
            console.log("error");
            return ('nums');
        } else {

            let parser2 = new DOMParser();
            let text2 = xhr2.responseText;
            let xmlDoc2 = parser2.parseFromString(xhr2.responseText, 'text/json');

            var result = (xmlDoc2.toString().split('hourly')[2]);
            var tst = result.toString();
            var result2 = tst.split('weather_code')[1];
            var tst2 = result2.toString().replace(':', '').replace('":"', '').replace('\]', '').replace('\}', '').replace('\"', '').replace('[', '').replace('}', '');

            nums = tst2.toString();
                console.log('forecast2  ' + nums)
              var  client = new Client({
                          user: process.env.db_user,
                          host: process.env.db_host,
                          database: process.env.db_name,
                          password: process.env.db_password,
                          port: process.env.db_port,
                      });
                      client.connect();
                  var VALUES = [nums]
                var a =  client.query(`insert into forecasths (fc_string) values  ($1);`, VALUES, (err, ress) => {

                                    if (err) {
                                        console.error(err);
                                          console.log("Получатель не найден")
                                    } else
                                    {


                                        console.log("Успешная отправка сообщения")}

                                });
                                client.end;

        }
    }
    console.log('cycle ' + calls)



}
function whatinbd()
{
  var  client = new Client({
              user: process.env.db_user,
              host: process.env.db_host,
              database: process.env.db_name,
              password: process.env.db_password,
              port: process.env.db_port,
          });
          client.connect();
          const sql = `SELECT fc_string FROM forecasths offset 1`;

      var  a =  client.query(sql, function(err, results) {
            if(err) console.log(err);
            else {

console.log(results.rows[1].fc_string)
  client.end;
            }

        });



}


function watchstation() {
    try {
        var flag = false
        let xhr = new XMLHttpRequest();
        xhr.open('GET', 'https://api.weatherlink.com/v1/NoaaExt.xml?user=001D0AE0C2EE&pass=qwaszxpolkmn123&apiToken=BCBAA7DF68B74FFDBC45569DB9D31D2C');
        xhr.send();
        xhr.onload = function() {
            if (xhr.status != 200) {
                console.log("error");
            } else {

                let parser = new DOMParser();
                let xmlDoc = parser.parseFromString(xhr.responseText, 'text/xml');


                let temperature = xmlDoc.getElementsByTagName("temp_c").nodeValue;
                let windir = xmlDoc.getElementsByTagName("wind_degrees")[0].childNodes[0].nodeValue;
                let windspeed = xmlDoc.getElementsByTagName("wind_mph")[0].childNodes[0].nodeValue;
                windspeed *= 0.44704;
                windspeed = Math.round(windspeed * 10) / 10
                let cert_date = new Date(xmlDoc.getElementsByTagName("observation_time_rfc822")[0].childNodes[0].nodeValue);
                let humidity = xmlDoc.getElementsByTagName("relative_humidity")[0].childNodes[0].nodeValue;

                console.log("scaning_date: " + cert_date.getFullYear() + "_" + cert_date.getMonth() + "_" + cert_date.getDate() + "_" + cert_date.getHours());
                console.log("temperature: " + temperature);
                switch (Math.round(windir / 45)) {
                    case 0:
                        console.log("windir: N");
                        break;
                    case 1:
                        console.log("windir: NE");
                        break;
                    case 2:
                        console.log("windir: E");
                        break;
                    case 3:
                        console.log("windir: SE");
                        break;
                    case 4:
                        console.log("windir: S");
                        break;
                    case 5:
                        console.log("windir: SW");
                        break;
                    case 6:
                        console.log("windir: W");
                        break;
                    case 7:
                        console.log("windir: NW");
                        break;
                    default:
                        console.log("windir: N");
                        break;

                }

                console.log("windir_deg: " + windir);
                console.log("windspeed: " + windspeed + " m/s");
                console.log("humidity: " + humidity + " %");


            }
        }





    } catch (e) {
        console.log(e)
        console.log('sorry')
    }




}


start();
