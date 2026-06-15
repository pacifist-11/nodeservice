# Node Task Service

Node.js CRUD microservice for operational tasks. It uses MongoDB through Mongoose when `MONGO_URL` is reachable and falls back to an in-memory store for local demos.

## Run

```bash
npm install
npm start
```

Default port: `8002`

## Endpoints

- `GET /tasks`
- `GET /tasks/:id`
- `POST /tasks`
- `POST /tasks/createtask`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`
