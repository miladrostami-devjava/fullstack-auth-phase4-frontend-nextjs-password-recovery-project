



# User Profile Web Application - Phase 3: Manage Articles

## Project Overview
This project is a modern web application for managing user profiles, developed in multiple phases. **Phase 3** focuses on implementing the **Manage Articles** feature, enabling authenticated users to create, view, update, and delete articles within a dedicated Articles tab in their profile. This phase includes updates to the frontend, backend, and database, with all CRUD operations successfully implemented and tested.

## Features of Phase 3
- **Articles Tab in User Profile**: A dedicated tab in the user profile, accessible only to authenticated users.
- **CRUD Operations for Articles**:
    - **Create**: Users can create new articles with a title and rich text content.
    - **Read**: Display a list of the user's articles with details (title, content, creation date, and update date).
    - **Update**: Edit the title and content of existing articles.
    - **Delete**: Delete articles with user confirmation.
- **Rich Text Editor**: Utilizes Quill for creating and editing article content with formatting options (e.g., bold, italic, lists, links).
- **Authentication**: The Articles tab is accessible only to users authenticated via JWT.
- **Persistent Storage**: Articles are stored in a MySQL database.
- **User Interface**: Responsive design using Bootstrap with localized messages for better user experience.
- **Successful Testing**: All features (frontend, backend, and database) have been thoroughly tested and function without errors.

## Technologies Used
### Frontend
- **Next.js**: React framework for server-side and client-side rendering (using App Router).
- **TypeScript**: For type safety and scalable development.
- **Quill**: Rich text editor for creating and editing article content.
- **Axios**: For making HTTP requests to backend APIs.
- **Bootstrap**: For styling the user interface.

### Backend
- **Spring Boot 3.5.3**: Java framework for building RESTful APIs.
- **Spring Data JPA**: For database management and CRUD operations.
- **Spring Security**: For JWT-based authentication.
- **Java 21**: Java version used for backend development.
- **MySQL Connector**: For connecting to the MySQL database.

### Database
- **MySQL**: Relational database for storing articles with the `articles` table.
- **Articles Table Schema**:
  ```sql
  CREATE TABLE articles (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      title VARCHAR(255) NOT NULL,
      content TEXT NOT NULL,
      user_id BIGINT NOT NULL,
      created_at DATETIME NOT NULL,
      updated_at DATETIME NOT NULL
  );
  ```

## Implementation Details
### Frontend
- **Component: `ArticlesTab.tsx`**:
    - Located in the user profile page (`/profile`), accessible only to logged-in users.
    - Includes a form for creating/editing articles with title and content fields (using Quill).
    - Displays a list of user articles with edit and delete options.
    - Handles errors (e.g., unauthenticated access or API failures) with user-friendly messages.
    - Uses Axios for CRUD requests to backend APIs.
- **Component: `RichTextEditor.tsx`**:
    - A Quill-based rich text editor for article content.
    - Uses `next/dynamic` with `{ ssr: false }` to load Quill on the client side, avoiding SSR issues.
    - Supports text formatting (headers, bold, italic, lists, links, etc.).
    - Synchronizes editor content with parent component state for creating and editing articles.

### Backend
- **RESTful APIs**:
    - `POST /api/articles`: Create a new article.
    - `GET /api/articles`: Retrieve the user's articles.
    - `PUT /api/articles/{id}`: Update an existing article.
    - `DELETE /api/articles/{id}`: Delete an article.
- **Authentication**: All APIs are protected with JWT, ensuring only authenticated users can access them.
- **Transaction Management**: Uses `@Transactional` in `ArticleService` to ensure database changes are committed.
- **SQL Logging**: Enabled with `spring.jpa.show-sql=true` for debugging database queries.

### Database
- **Table: `articles`**: Designed to store articles with fields for `id`, `title`, `content`, `user_id`, `created_at`, and `updated_at`.
- **MySQL Connection**: Configured in `application.properties` for MySQL integration.
- **Validation**: Uses `spring.jpa.hibernate.ddl-auto=validate` to ensure table compatibility with the Entity.

## Repositories
- **Backend Repository**: [fullstack-auth-phase3-backend](https://github.com/miladrostami-devjava/fullstack-auth-phase3-backend)
- **Frontend Repository**: [fullstack-auth-phase3-frontend-nextjs](https://github.com/miladrostami-devjava/fullstack-auth-phase3-frontend-nextjs-Article-Tab-Improvements-project)

## Prerequisites
- **Node.js**: Version 18 or higher for the frontend.
- **Java**: Version 21 for the backend.
- **MySQL**: Version 8 for the database.
- **Maven**: For managing backend dependencies.
- **NPM**: For managing frontend dependencies.

## Installation and Setup
1. **Clone the Repositories**:
   ```bash
   git clone https://github.com/miladrostami-devjava/fullstack-auth-phase3-backend
   git clone https://github.com/miladrostami-devjava/fullstack-auth-phase3-frontend-nextjs-Article-Tab-Improvements-project
   ```

2. **Install Frontend**:
   ```bash
   cd fullstack-auth-phase3-frontend-nextjs-Article-Tab-Improvements-project
   npm install
   npm run dev
   ```
   The application runs at `http://localhost:3000`.

3. **Install Backend**:
   ```bash
   cd fullstack-auth-phase3-backend
   mvn install
   mvn spring-boot:run
   ```
   APIs are available at `http://localhost:9090`.

4. **Database Setup**:
    - Create a MySQL database (e.g., `myapp`):
      ```sql
      CREATE DATABASE myapp;
      ```
    - Update `application.properties` in the backend:
      ```properties
      spring.datasource.url=jdbc:mysql://localhost:3306/myapp?useSSL=false&serverTimezone=UTC
      spring.datasource.username=your_username
      spring.datasource.password=your_password
      spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
      spring.jpa.hibernate.ddl-auto=validate
      spring.jpa.show-sql=true
      ```

5. **Create Articles Table**:
   ```sql
   CREATE TABLE articles (
       id BIGINT PRIMARY KEY AUTO_INCREMENT,
       title VARCHAR(255) NOT NULL,
       content TEXT NOT NULL,
       user_id BIGINT NOT NULL,
       created_at DATETIME NOT NULL,
       updated_at DATETIME NOT NULL
   );
   ```

6. **Testing**:
    - Navigate to `http://localhost:3000/profile` and log in.
    - Access the Articles tab and test CRUD operations.

## Testing
- **Create Article**: Verified that articles with title and rich text content are saved in the database.
- **Read Articles**: User articles are displayed correctly in the Articles tab.
- **Update Article**: Changes to title and content are successfully saved.
- **Delete Article**: Articles are deleted with user confirmation.
- **Authentication**: Access to the Articles tab is restricted to authenticated users.
- **Database**: SQL queries logged and verified to ensure proper data storage.

## Resolved Issues
- **Quill Errors**:
    - Issue: Errors like `Class constructor Quill cannot be invoked without 'new'` and `quillRef.current.on is not a function`.
    - Solution: Used `next/dynamic` with `{ ssr: false }` to load Quill on the client side.
- **Database Storage**:
    - Issue: Articles not saving in MySQL.
    - Solution: Corrected `application.properties`, rebuilt the `articles` table, and added `@Transactional`.


## Contributing
To contribute, please create a Pull Request or report issues in the respective repositories:
- Backend: [fullstack-auth-phase3-backend](https://github.com/miladrostami-devjava/fullstack-auth-phase3-backend-spring-jwt-Article-Tab-Improvements-project)



)
- Frontend: [fullstack-auth-phase3-frontend-nextjs](https://github.com/miladrostami-devjava/fullstack-auth-phase3-frontend-nextjs-Article-Tab-Improvements-project)





## Technical Details:
Email validation uses a simple regex pattern:

js
Copy
Edit
function isValidEmail(email) {
const emailRegex = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
return emailRegex.test(email);
}
## Password validation enforces the following rules:

Minimum 8 characters

At least one uppercase letter

At least one lowercase letter

At least one digit

At least one special character

js
Copy
Edit
function isValidPassword(password) {
const minLength = 8;
const hasUpperCase = /[A-Z]/.test(password);
const hasLowerCase = /[a-z]/.test(password);
const hasNumber = /\d/.test(password);
const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
}
Validation runs inside the form submission handler (handleSubmit), showing error messages when validation fails.

## Important Notes:
Frontend validation improves user experience by preventing invalid requests.

Always complement frontend validation with backend validation for security reasons.













This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



Absolutely! Here's the **full English version** of the `README.md` content for your **Frontend Repository** (`FullStack-Project2-JWT-Auth-Part-Frontend-Tag2`) based on the structure and explanation you provided:

---



This repository contains the **frontend** part of a full-stack JWT authentication project using **Next.js** and **TypeScript**.  
It works together with a backend Spring Boot app to provide secure login, token management, and protected routes.



## 📌 About the Project

This full-stack application demonstrates a secure user authentication system with:

- ✅ **JWT (JSON Web Tokens)**
- ✅ **Access & Refresh Token support**
- ✅ **HTTP-only Cookies**
- ✅ **Authentication-based Navigation**
- ✅ **Frontend-Bakend Integration**
- ✅ **Clean UI using Tailwind CSS**

The frontend handles:

- User registration/login
- Cookie-based token handling
- Route protection
- Logout and refresh flow
- Context state management for user and cart

---

## ⚙️ Technologies Used

- **Next.js (App Router & Client Components)**
- **TypeScript**
- **Tailwind CSS**
- **Axios**
- **React Context API**
- **js-cookie**
- **JWT Authentication**

---

## 🧪 Getting Started (Development)

### 1. Clone this repository

```bash
git clone https://github.com/miladrostami-devjava/FullStack-Project2-JWT-Auth-Part-Frontend-Tag2.git
cd FullStack-Project2-JWT-Auth-Part-Frontend-Tag2
````

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env.local` file in the root and add:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
```

Make sure your backend server is running at port `8080`.
You can find the backend setup here:

🔗 [Backend Guide](https://github.com/miladrostami-devjava/FullStack-Project2-JWT-Auth-Part-Backend-Tag2#readme)

---

### 4. Start the frontend server

```bash
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

---

## 🧭 Project Structure

```bash
components/
  Navbar.tsx         → Dynamic navbar (auth-aware)
  ProtectedRoute.tsx → Route guard
pages/
  login.tsx          → User login
  dashboard.tsx      → Protected route
  store.tsx          → Product listing
context/
  AuthContext.tsx    → Manages auth state
  ShoppingCart.tsx   → Cart state
utils/
  axiosConfig.ts     → Axios instance with auth headers
```

---

## 🔐 Authentication Flow (JWT + Cookies)

1. User logs in → receives **access token** + **refresh token**
2. Tokens are stored in **HTTP-only cookies**
3. Axios sends cookies automatically in API requests
4. If access token expires, a request is made using refresh token
5. Logout clears the cookies and context

---

## 🔗 Backend API (Spring Boot)

* REST API located at `/api/v1/auth/**`
* JWT secured using Spring Security 6
* MySQL used as the database
* Token-based authentication implemented

📎 [Backend GitHub Repo](https://github.com/miladrostami-devjava/FullStack-Project2-JWT-Auth-Part-Backend-Tag2)

---

## 👨‍💻 Author

**Milad Rostami**
📧 [miladrostami-Email](miladrostami24@gmail.com)
🔗 [LinkedIn](https://www.linkedin.com/in/milad-rostami-07798484/)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

