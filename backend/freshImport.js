import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import Question from "../models/Question.js"; // adjust path if needed

const DATA_FOLDER = "./data";

async function freshImport() {
  try {
    console.log("🗑️ Deleting old questions...");
    await Question.deleteMany({});
    console.log("✔ All old questions deleted\n");

    const files = fs.readdirSync(DATA_FOLDER).filter(f => f.endsWith(".json"));

    for (const file of files) {
      console.log(`📥 Importing: ${file}`);

      const filePath = path.join(DATA_FOLDER, file);

      try {
        const text = fs.readFileSync(filePath, "utf-8");

        // Validate JSON
        const jsonData = JSON.parse(text);

        if (!Array.isArray(jsonData)) {
          console.log(`❌ Invalid JSON format in ${file}`);
          continue;
        }

        await Question.insertMany(jsonData);
        console.log(`✅ Imported ${file}\n`);

      } catch (err) {
        console.log(`❌ Error importing ${file}: ${err.message}\n`);
      }
    }

    console.log("🎉 All JSON files imported successfully!");
    console.log("🌐 Server connected & Import complete.\n");

  } catch (err) {
    console.error("❌ Unexpected error:", err);
  } finally {
    mongoose.connection.close();
  }
}

// --- Connect to DB then import ---
mongoose
  .connect("mongodb://127.0.0.1:27017/quizdb")
  .then(() => {
    console.log("🌐 MongoDB Connected!");
    freshImport();
  })
  .catch(err => console.error("❌ MongoDB Connection Error:", err));
