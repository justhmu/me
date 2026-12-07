export interface Result {
  rps?: number;
  technology: string;
  href: string;
}

export interface Benchmark {
  name: string;
  results: Result[];
}

export interface Data {
  contenders: string[];
  benchmarks: Benchmark[];
}

export default {
  contenders: ["Node.js", "Bun", "Python", "Python", "Go", ".NET Core"],
  benchmarks: [
    {
      name: "Version",
      results: [
        {
          technology: "26.13",
        },
        { technology: "1.4" },
        { technology: "3.15.2" },
        { technology: "3.15.2" },
        { technology: "1.27.4" },
        { technology: "11.0.101" },
      ],
    },
    {
      name: "HTTP",
      results: [
        {
          rps: 27500,
          technology: "node:http",
          href: "https://nodejs.org/api/http.html",
        },
        {
          rps: 36250,
          technology: "Bun.serve",
          href: "https://bun.com/reference/bun/serve",
        },
        {
          rps: 23750,
          technology: "uvicorn",
          href: "https://uvicorn.dev/",
        },
        {
          rps: 25000,
          technology: "granian (RSGI)",
          href: "https://github.com/emmett-framework/granian",
        },
        {
          rps: 35000,
          technology: "net/http",
          href: "https://pkg.go.dev/net/http",
        },
        {
          rps: 35000,
          technology: "Kestrel",
          href: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel?view=aspnetcore-11.0",
        },
      ],
    },
    {
      name: "Framework",
      results: [
        {
          rps: 20000,
          technology: "express.js",
          href: "https://expressjs.com/",
        },
        {
          rps: 33750,
          technology: "Hono",
          href: "https://hono.dev/",
        },
        {
          rps: 23750,
          technology: "FastAPI",
          href: "https://fastapi.tiangolo.com/",
        },
        {
          rps: 25000,
          technology: "granian (RSGI)",
          href: "https://github.com/emmett-framework/granian",
        },
        {
          rps: 31250,
          technology: "chi",
          href: "https://github.com/go-chi/chi/",
        },
        {
          rps: 35000,
          technology: "WebApplication",
          href: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/webapplication?view=aspnetcore-11.0",
        },
      ],
    },
    {
      name: "Database",
      results: [
        {
          rps: 8750,
          technology: "node-postgres",
          href: "https://node-postgres.com/",
        },
        {
          rps: 13750,
          technology: "bun:sql",
          href: "https://bun.com/docs/runtime/sql",
        },
        {
          rps: 7500,
          technology: "asyncpg",
          href: "https://pypi.org/project/asyncpg/",
        },
        {
          rps: 10000,
          technology: "asyncpg",
          href: "https://pypi.org/project/asyncpg/",
        },
        {
          rps: 12500,
          technology: "pgx",
          href: "https://github.com/jackc/pgx",
        },
        {
          rps: 10000,
          technology: "Npgsql",
          href: "https://www.npgsql.org/",
        },
      ],
    },
    {
      name: "Cache",
      results: [
        {
          rps: 10000,
          technology: "node-redis",
          href: "https://redis.js.org/",
        },
        {
          rps: 15000,
          technology: "bun:redis",
          href: "https://bun.com/docs/runtime/redis",
        },
        {
          rps: 10000,
          technology: "redis.asyncio",
          href: "https://redis.io/docs/latest/develop/clients/redis-py/async/",
        },
        {
          rps: 15000,
          technology: "redis.asyncio",
          href: "https://redis.io/docs/latest/develop/clients/redis-py/async/",
        },
        {
          rps: 0,
          technology: "(no data)",
          href: "",
        },
        {
          rps: 0,
          technology: "(no data)",
          href: "",
        },
      ],
    },
  ],
} as Data;
