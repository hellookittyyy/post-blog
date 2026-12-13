let mongoose = require("mongoose");
let Schema = mongoose.Schema;

let postSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Enter a title"],
      trim: true,
      maxlength: [100, "Title must be 100 characters or less"],
    },
    description: {
      type: String,
      required: [true, "Enter a description"],
      trim: true,
      maxlength: [5000, "Description must be 5000 characters or less"],
    },
    author: {
      type: String,
      required: [true, "Enter an author"],
      trim: true,
      maxlength: [50, "Author must be 50 characters or less"],
    },
  },
  { timestamps: true } // createdAt і updatedAt додаються автоматично
);

let postModel = mongoose.model("postModel", postSchema);

module.exports = postModel;
