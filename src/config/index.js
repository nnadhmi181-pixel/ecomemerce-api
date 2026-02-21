import dotenv from "dotenv"

dotenv.config()

const ENV = {
  port: process.env.PORT,
  nodeENV: process.env.NODE_ENV,
};

export default ENV