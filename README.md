# 🧠 RepoMind
### AI-Powered GitHub Repository Assistant

RepoMind is an AI-powered GitHub repository assistant that helps developers understand unfamiliar codebases through **Retrieval-Augmented Generation (RAG)**.

**Live Demo:** [View RepoMind](https://repomind-blue.vercel.app)

Connect a GitHub repository, let RepoMind index its source code, and ask questions about its architecture, implementation, and functionality. Get context-aware answers based on the actual repository code.

## ✨ Features

- **GitHub OAuth Authentication:** Securely sign in using your GitHub account.
- **Repository Integration:** Connect GitHub repositories for code analysis.
- **Code Indexing:** Fetch, filter, chunk, and index repository source files.
- **AI-Powered Chat:** Ask natural-language questions about your codebase.
- **Retrieval-Augmented Generation:** Generate answers using relevant code retrieved from the indexed repository.
- **Source Citations:** View references to the source files used to generate answers.
- **Streaming Responses:** Receive AI responses progressively.
- **Chat Sessions:** Maintain conversations for individual repositories.
- **Vector Search:** Store and retrieve code embeddings using PostgreSQL with pgvector.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI | Tailwind CSS, shadcn/ui |
| Backend | Java, Spring Boot |
| AI Integration | Spring AI, Google Gemini |
| AI Architecture | Retrieval-Augmented Generation (RAG) |
| Database | PostgreSQL |
| Vector Database | pgvector |
| Authentication | GitHub OAuth 2.0 |
| Containerization | Docker, Docker Compose |
| Build Tool | Maven |

## 🏗️ Architecture

RepoMind follows a full-stack architecture where the frontend communicates with the Spring Boot backend, which handles authentication, repository indexing, retrieval, and AI-powered responses.

```text
          User
           |
           v
     Next.js Frontend
           |
           v
     Spring Boot API
           |
     +-----+------+
     |            |
     v            v
 GitHub API   PostgreSQL
     |         + pgvector
     v            |
 Repository       |
 Source Code      |
     |            |
     v            |
 Code Indexing    |
 & Chunking       |
     |            |
     v            |
 Embeddings ------+
     |
     v
 Hybrid Retrieval / RAG
     |
     v
  Google Gemini
     |
     v
 AI Response
 with Source Citations
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Java 21 or newer
- Node.js and npm
- Docker Desktop
- Git
- Google Gemini API key
- GitHub OAuth application credentials

### 1. Clone the Repository

```bash
git clone https://github.com/rahulpatil2912/RepoMind.git
cd RepoMind
```

### 2. Start PostgreSQL with pgvector

```bash
docker compose up -d
```

Verify that the database container is running:

```bash
docker ps
```

### 3. Configure the Backend

Create your local configuration file:

`backend/src/main/resources/application.properties`

Add the required database, GitHub OAuth, and Google Gemini configuration.

Use your own credentials and keep this file private. Never commit API keys, client secrets, or passwords.

### 4. Run the Backend

Open a terminal:

```bash
cd backend
```

Run:

```bash
.\mvnw.cmd spring-boot:run
```

The backend runs on:

`http://localhost:8080`

### 5. Run the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs on:

`http://localhost:3000`

## 📁 Project Structure

```text
RepoMind/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── client/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── package.json
│
├── docker/
│   └── postgres/
│       └── init-extensions.sql
│
├── docker-compose.yml
└── .gitignore
```

## 🔮 Future Improvements

- Improved hybrid retrieval and ranking.
- Support for additional AI models.
- Better repository understanding and code navigation.
- Enhanced indexing performance.
- Production deployment and scalability improvements.

## 👨‍💻 Author

**Rahul Patil**

B.Tech Computer Engineering Student

- GitHub: [@rahulpatil2912](https://github.com/rahulpatil2912)

---

⭐ If you find RepoMind interesting, consider giving this repository a star!