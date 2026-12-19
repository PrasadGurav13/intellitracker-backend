import "dotenv/config";
import { register } from "tsconfig-paths";

register({
  baseUrl: __dirname,
  paths: { "~/*": ["./*"] },
});

// eslint-disable-next-line @typescript-eslint/no-require-imports
const app = require("./app").default;

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
