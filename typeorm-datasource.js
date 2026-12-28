var typeorm = require("typeorm");
var EntitySchema = typeorm.EntitySchema;

const Users = require("./entity/Users")

// Shared TypeORM 0.3 DataSource (replaces the 0.2 global connection registry).
const AppDataSource = new typeorm.DataSource({
  name: "mysql",
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "root",
  database: "acme",
  synchronize: true,
  "logging": true,
  entities: [
    new EntitySchema(Users)
  ]
})

module.exports = AppDataSource
