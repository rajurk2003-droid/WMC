import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    // 🔑 Link to Firebase (PRIMARY IDENTITY)
    uid: {
      type: String,
      required: true,
      unique: true,
      index: true
    },

    // 📧 Reference info (NOT auth)
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true
    },

    // 👤 Profile info
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      trim: true
    },

    avatarUrl: {
      type: String
    },

    // 🛂 Authorization (NOT authentication)
    role: {
      type: String,
      enum: ["user", "admin", "instructor"],
      default: "user"
    },

    // 📚 Example app-specific data
    enrolledCourses: [
      {
        courseId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Course",
          required: true
        },
        enrolledAt: {
          type: Date,
          default: Date.now
        },
        progress: {
          type: Number,
          default: 0,
          min: 0,
          max: 100
        }
      }
    ],

    // ⚙️ User preferences
    preferences: {
      theme: {
        type: String,
        enum: ["light", "dark"],
        default: "light"
      },
      language: {
        type: String,
        default: "en"
      }
    },

    // 📊 Metadata
    lastLoginAt: {
      type: Date
    }
  },
  {
    timestamps: true // adds createdAt & updatedAt
  }
);

export const User = mongoose.model("User", UserSchema);
