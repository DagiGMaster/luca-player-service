const playerProperties = {
  _id: { type: "string", example: "652f1a3b9c1e4a2b8c9d0e1f" },
  name: { type: "string", example: "Lionel Messi" },
  position: { type: "string", example: "Forward" },
  team: { type: "string", example: "Inter Miami" },
  age: { type: "integer", minimum: 0, example: 37 },
  createdAt: { type: "string", format: "date-time" },
  updatedAt: { type: "string", format: "date-time" },
};

const playerInput = {
  type: "object",
  required: ["name"],
  properties: {
    name: { type: "string", example: "Lionel Messi" },
    position: { type: "string", example: "Forward" },
    team: { type: "string", example: "Inter Miami" },
    age: { type: "integer", minimum: 0, example: 37 },
  },
};

export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Player Service API",
    version: "0.1.0",
    description: "CRUD API for players. Interactive docs are only served in the dev environment.",
  },
  servers: [{ url: "/api/players", description: "Player service base path (behind the ALB)" }],
  tags: [
    { name: "Health" },
    { name: "Players" },
  ],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Health check",
        responses: {
          "200": {
            description: "Service is up",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    service: { type: "string", example: "player-service" },
                    status: { type: "string", example: "ok" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/": {
      get: {
        tags: ["Players"],
        summary: "List all players",
        responses: {
          "200": {
            description: "Array of players",
            content: {
              "application/json": {
                schema: { type: "array", items: { $ref: "#/components/schemas/Player" } },
              },
            },
          },
        },
      },
      post: {
        tags: ["Players"],
        summary: "Create a player",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/PlayerInput" } } },
        },
        responses: {
          "201": {
            description: "Created player",
            content: { "application/json": { schema: { $ref: "#/components/schemas/Player" } } },
          },
          "400": { $ref: "#/components/responses/BadRequest" },
        },
      },
    },
    "/{id}": {
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "string" }, description: "Player id" },
      ],
      get: {
        tags: ["Players"],
        summary: "Get a player by id",
        responses: {
          "200": {
            description: "The player",
            content: { "application/json": { schema: { $ref: "#/components/schemas/Player" } } },
          },
          "404": { $ref: "#/components/responses/NotFound" },
          "400": { $ref: "#/components/responses/BadRequest" },
        },
      },
      put: {
        tags: ["Players"],
        summary: "Update a player",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/PlayerInput" } } },
        },
        responses: {
          "200": {
            description: "Updated player",
            content: { "application/json": { schema: { $ref: "#/components/schemas/Player" } } },
          },
          "404": { $ref: "#/components/responses/NotFound" },
          "400": { $ref: "#/components/responses/BadRequest" },
        },
      },
      delete: {
        tags: ["Players"],
        summary: "Delete a player",
        responses: {
          "204": { description: "Deleted (no content)" },
          "404": { $ref: "#/components/responses/NotFound" },
          "400": { $ref: "#/components/responses/BadRequest" },
        },
      },
    },
  },
  components: {
    schemas: {
      Player: { type: "object", properties: playerProperties },
      PlayerInput: playerInput,
      Error: {
        type: "object",
        properties: {
          message: { type: "string" },
          error: { type: "string" },
        },
      },
    },
    responses: {
      NotFound: {
        description: "Resource not found",
        content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
      },
      BadRequest: {
        description: "Invalid request",
        content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
      },
    },
  },
};
