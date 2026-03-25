# 🏋️‍♂️ Gym Management System Database (NoSQL)

A robust NoSQL database designed to manage a modern gym facility. Built from scratch using **MongoDB**, this project demonstrates hands-on experience with document-based data modeling, cloud deployment, and complex data analysis.

## 🚀 Key Features & Business Logic
- **Data Modeling:** Efficiently structured collections for `members`, `coaches`, and subscription `packages` using references and embedding where appropriate.
- **Cloud Integration:** Fully deployed and hosted on **MongoDB Atlas** for remote access and team collaboration.
- **Real-world Scenarios:** Implemented promotional campaigns tracking (e.g., "Ramadan 20% Discount" promo codes) and pricing adjustments.
- **Advanced Aggregations:** Developed complex aggregation pipelines (using `$lookup`, `$group`, `$sort`) to extract valuable business insights, such as calculating total revenue and ranking coaches by trainee count.

## 🛠️ Tech Stack & Tools
- MongoDB (NoSQL)
- Mongo Shell (`mongosh`)
- MongoDB Compass
- MongoDB Atlas (Cloud)
- MongoDB Database Tools (`mongodump` & `mongorestore`)

## 📁 Repository Structure
- `*.bson` & `*.json`: Database backup files. You can restore this database locally using `mongorestore`.
- `someQueries.js`: Contains the core CRUD operations, custom promotional queries, and the advanced aggregation pipelines used to generate business reports.

---
*Built as a foundational project to master NoSQL databases and Backend Data Architecture.*
