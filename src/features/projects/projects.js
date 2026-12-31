export const projects = [
  {
    name: "AI Chat",
    url: "https://github.com/IsmaelDLG/ai_chat",
    description:
      "A full stack chat application that connects to local or remote language models. Replies stream in as they are written, conversations are saved, and the model can search the web when it needs to. It is deployed to Azure with infrastructure as code and continuous deployment.",
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions", "Azure", "Bicep"],
    icon: {
      background: "#17382c",
      stroke: "#6ee7b7",
      paths: [
        "M12 16.5a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-6L16.5 32v-4.5H16a4 4 0 0 1-4-4z",
        "M17.5 18.5h9M17.5 22.5H23",
      ],
    },
  },
  {
    name: "FastAPI TicTacToe",
    url: "https://github.com/IsmaelDLG/FastAPI-TicTacToe",
    description:
      "A REST API for playing tic-tac-toe, with user accounts, JWT authentication, saved games, database migrations and tests.",
    stack: ["FastAPI", "SQLAlchemy", "Alembic", "SQLite", "pytest"],
    icon: {
      background: "#1d2b33",
      stroke: "#93cfe8",
      paths: ["M18.5 12v20M25.5 12v20M12 18.5h20M12 25.5h20"],
    },
  },
];
