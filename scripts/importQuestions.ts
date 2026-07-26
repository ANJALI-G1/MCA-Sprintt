import mongoose from "mongoose";
import Question from "@/models/Question";
import questions from "./questions.json";

async function importQuestions() {
  try {
    await mongoose.connect(
      "mongodb+srv://motupatlu1234com_db_user:dDYd3TzSuRbZa1yF@cluster0.habmhji.mongodb.net/?appName=Cluster0"
    );

    await Question.insertMany(questions);

    console.log(`✅ Imported ${questions.length} questions successfully`);

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

importQuestions();