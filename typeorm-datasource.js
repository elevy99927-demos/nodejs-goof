const { DataSource, EntitySchema } = require("typeorm");

const Users = require("./entity/Users");

// Shared TypeORM 0.3 DataSource (replaces the 0.2 createConnection/getConnection API).
const AppDataSource = new DataSource({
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
});

module.exports = AppDataSource;
