
import 'dotenv/config'
import session from 'express-session'
import connectPgSimple from 'connect-pg-simple'
import pg from 'pg'

const { Pool } = pg

// Create PostgreSQL connection pool for sessions
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

// Initialize PostgreSQL session store
const PgSession = connectPgSimple(session)

const sessionMiddleware = session({
  store: new PgSession({
    pool,
    tableName: 'flux_sessions',
    createTableIfMissing: true,
  }),

  name: 'flux.sid',
  secret: process.env.SESSION_SECRET,

  resave: false,
  saveUninitialized: false,

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000,
  },
})

export default sessionMiddleware
