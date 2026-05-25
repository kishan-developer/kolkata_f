/* eslint-disable */
// Seed initial Super Admin. Run: `npx tsx scripts/seed.ts` or `npm run seed`
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { config } from "dotenv";

config({ path: ".env.local" });
config();

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, lowercase: true },
    passwordHash: String,
    role: String,
    active: Boolean,
  },
  { timestamps: true }
);

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set");
  await mongoose.connect(uri);
  const User = mongoose.models.User || mongoose.model("User", UserSchema);
  const email = (process.env.SEED_ADMIN_EMAIL || "admin@mediafleetblue.com").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";
  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`[seed] user ${email} already exists, updating to super_admin + resetting password`);
    existing.role = "super_admin";
    existing.active = true;
    existing.passwordHash = await bcrypt.hash(password, 10);
    await existing.save();
  } else {
    await User.create({
      name: "Super Admin",
      email,
      passwordHash: await bcrypt.hash(password, 10),
      role: "super_admin",
      active: true,
    });
    console.log(`[seed] created super_admin ${email}`);
  }
  console.log(`[seed] password: ${password}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
