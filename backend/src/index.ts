import "reflect-metadata";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { buildSchema } from "type-graphql";
import { AppDataSource } from "./config/data-source";
import { UserResolver } from "./resolvers/UserResolver";
import { createDatabaseIfNotExists } from "./config/createDatabase";
import { verifyToken } from "./utils/jwt";

const main = async () => {
  try {
    await createDatabaseIfNotExists();

    // DB connection
    await AppDataSource.initialize();

    // Build GraphQL schema
    const schema = await buildSchema({
      resolvers: [UserResolver],
    });

    // Create Apollo Server
    const server = new ApolloServer({
      schema,
    });

    // Start server
    const { url } = await startStandaloneServer(server, {
      listen: { port: 4000 },

      context: async ({ req }) => {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
          return { user: null };
        }

        try {
          const token = authHeader.split(" ")[1]; // Bearer TOKEN
          const payload: any = verifyToken(token);

          return { user: payload };
        } catch {
          return { user: null };
        }
      },
    });
    console.log(`🚀 Server running at ${url}`);
  } catch (err) {
    console.error("Fatal error starting server:", err);
    // ensure non-zero exit if start fails
    process.exit(1);
  }
};

process.on("unhandledRejection", (reason) => {
  console.error("UnhandledRejection:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("UncaughtException:", err);
});

main();
