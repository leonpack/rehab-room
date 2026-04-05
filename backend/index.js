import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import db from "./db.js";

const app = new Elysia()
  .use(cors()) // Enable CORS for frontend connection
  
  // Create an appointment
  .post("/api/appointments", ({ body, set }) => {
    try {
      const { name, phone, service, date, time, notes } = body;
      
      // Basic validation
      if (!name || !phone) {
        set.status = 400;
        return { error: "Name and phone are required" };
      }

      const insert = db.prepare(
        "INSERT INTO appointments (name, phone, service, date, time, notes) VALUES (?, ?, ?, ?, ?, ?)"
      );
      const result = insert.run(name, phone, service || "", date || "", time || "", notes || "");
      
      return { success: true, id: Math.round(result.lastInsertRowid) };
    } catch (error) {
      set.status = 500;
      return { error: "Failed to create appointment" };
    }
  })

  // Get all appointments
  .get("/api/appointments", () => {
    const query = db.query("SELECT * FROM appointments ORDER BY created_at DESC");
    return query.all();
  })

  // Create a feedback (comment/rating)
  .post("/api/feedbacks", ({ body, set }) => {
    try {
      const { name, comment, rating } = body;
      
      if (!name) {
        set.status = 400;
        return { error: "Name is required" };
      }

      const insert = db.prepare(
        "INSERT INTO feedbacks (name, comment, rating) VALUES (?, ?, ?)"
      );
      // Ensure rating is an integer if provided
      const parsedRating = rating ? parseInt(rating, 10) : null;
      const result = insert.run(name, comment || "", parsedRating);
      
      return { success: true, id: Math.round(result.lastInsertRowid) };
    } catch (error) {
      console.error(error);
      set.status = 500;
      return { error: "Failed to create feedback" };
    }
  })

  // Get all feedbacks
  .get("/api/feedbacks", () => {
    const query = db.query("SELECT * FROM feedbacks ORDER BY created_at DESC");
    return query.all();
  })

  .listen(3000);

console.log(
  `🦊 Rehab Room backend is running at ${app.server?.hostname}:${app.server?.port}`
);
