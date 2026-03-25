# 🚀 User Directory Dashboard

A modern and responsive **User Directory Dashboard** built using React.  
This project was developed as part of a frontend assessment.

---

## 📌 Features

### ✅ Dashboard
- Displays users in a clean table layout
- Shows:
  - Name
  - Email
  - Phone
  - Company

### 🔍 Search
- Filter users by **name or email**
- Case-insensitive search
- Debounced input for better performance

### 🔃 Sorting
- Sort users by:
  - Name (Ascending / Descending)
  - Company (Ascending / Descending)

### 👤 User Detail Page
- Click on any user row to view full details
- Displays:
  - Name
  - Email
  - Phone
  - Website
  - Company
  - City

---

## 🎨 UI/UX Enhancements

- Modern **gradient-based UI**
- Smooth hover effects
- Skeleton loading (Dashboard)
- Spinner loader (Detail page)
- Responsive design
- Clean and consistent theme

---

## ⚙️ Tech Stack

- React.js
- React Router DOM
- CSS (Custom styling)

---

## 🌐 API Used

- https://jsonplaceholder.typicode.com/users

---

## 📂 Project Structure

```
src/
├── components/
│ ├── UserTable.js
│ ├── SearchBar.js
│ ├── SortControls.js
│ ├── Loader.js
│ └── SkeletonLoader.js
│
├── pages/
│ ├── Dashboard.js
│ └── UserDetail.js
│
├── services/
│ └── api.js
│
├── hooks/
│ └── useDebounce.js
│
├── styles.css
├── App.js
└── index.js
```


---

## 🚀 Getting Started

 1. Clone the repository

```bash
git clone <https://github.com/Sangeeta-Prajapati/user-directory.git>
cd user-directory
```

2. Install dependencies
```bash
 npm install
```


3. Run the project
 ``` bash
npm start
```


## 🌍 Live Demo
 https://user-directory-pink-tau.vercel.app/


## 🌍 Deployment
### Vercel
- Connect GitHub repo
- Auto deploy on push

## 💡 Key Highlights
- Component-based architecture
- Efficient state management using React hooks
- Client-side filtering and sorting
- Clean UI with focus on user experience
- Error handling and loading states implemented


## 📬 Submission
This project was completed as part of a frontend assignment and demonstrates:

- Strong React fundamentals
- Clean UI/UX practices
- Problem-solving and edge-case handling



### 👨‍💻 Author

## Sangeeta Prajapati

- GitHub: https://github.com/Sangeeta-Prajapati

- LinkedIn: https://www.linkedin.com/in/sangeeta-prajapati-496b64243/
