const sequelize = require ('../bd')
const DataTypes = require ('sequelize')


const weatherdb = sequelize.define('weatherdb',
{

    id:{ type: DataTypes.BIGINT,autoIncrement: true,
      primaryKey: true},
    date:{ type: DataTypes.STRING},
temperature:{ type: DataTypes.DOUBLE(8,2)},
   windir_deg:{ type: DataTypes.SMALLINT},
    windspeed:{ type: DataTypes.DOUBLE(8,2)},
  humidity:{ type: DataTypes.SMALLINT},

})
const forecastH = sequelize.define('forecasth',
{

    id:{ type: DataTypes.BIGINT,autoIncrement: true,
      primaryKey: true},
fc_string:{ type: DataTypes.STRING}

})



module.exports = {weatherdb,forecastH}
