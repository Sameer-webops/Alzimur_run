import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entity/User";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "127.0.0.1",
  port: 5432,
  username: "postgres",
  password: "SAme10@@", // 🔴 change this
  database: "alzimer_db",
  synchronize: true,
  logging: false,
  entities: [User],
});