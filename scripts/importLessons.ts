import mongoose from "mongoose";
import Lesson from "@/models/Lesson";
import lessons from "./lesson.json";

async function importLessons() {
  try {
    // Connect to MongoDB
    await mongoose.connect(
          "mongodb+srv://motupatlu1234com_db_user:dDYd3TzSuRbZa1yF@cluster0.habmhji.mongodb.net/?appName=Cluster0"
        );

    console.log("✅ Connected to MongoDB");

    // Uncomment if you want to remove existing lessons first
    // await Lesson.deleteMany({});
    // console.log("🗑️ Existing lessons deleted");

    const insertedLessons = await Lesson.insertMany(lessons, {
      ordered: false, // continues inserting even if one document fails
    });

    console.log(
      `✅ Successfully imported ${insertedLessons.length} lesson(s).`
    );

    process.exit(0);
  } catch (error: any) {
    console.error("❌ Import failed!");

    if (error.writeErrors) {
      error.writeErrors.forEach((err: any, index: number) => {
        console.log(`\nError ${index + 1}:`);
        console.log(err.errmsg || err.message);
      });
    } else {
      console.error(error);
    }

    process.exit(1);
  }
}

importLessons();