import { sql } from '@vercel/postgres';

export async function initDb() {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      name VARCHAR(255),
      stripe_account_id VARCHAR(255),
      stripe_access_token TEXT,
      stripe_refresh_token TEXT,
      subscription_status VARCHAR(50) DEFAULT 'trial',
      subscription_id VARCHAR(255),
      trial_ends_at TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS invoices (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id),
      stripe_invoice_id VARCHAR(255) UNIQUE NOT NULL,
      customer_email VARCHAR(255),
      customer_name VARCHAR(255),
      amount_due INTEGER,
      currency VARCHAR(10),
      status VARCHAR(50),
      due_date TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS reminders (
      id SERIAL PRIMARY KEY,
      invoice_id INTEGER REFERENCES invoices(id),
      user_id INTEGER REFERENCES users(id),
      day_number INTEGER NOT NULL,
      sent_at TIMESTAMP,
      opened_at TIMESTAMP,
      email_subject TEXT,
      email_body TEXT,
      status VARCHAR(50) DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS reminder_schedules (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) UNIQUE,
      day_7_enabled BOOLEAN DEFAULT true,
      day_14_enabled BOOLEAN DEFAULT true,
      day_21_enabled BOOLEAN DEFAULT true,
      day_30_enabled BOOLEAN DEFAULT true,
      day_7_tone VARCHAR(50) DEFAULT 'friendly',
      day_14_tone VARCHAR(50) DEFAULT 'professional',
      day_21_tone VARCHAR(50) DEFAULT 'firm',
      day_30_tone VARCHAR(50) DEFAULT 'final',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  console.log('Database tables initialized');
}

export async function getUser(email: string) {
  const result = await sql`SELECT * FROM users WHERE email = ${email}`;
  return result.rows[0];
}

export async function createUser(email: string, name: string) {
  const trialEnds = new Date();
  trialEnds.setDate(trialEnds.getDate() + 14);

  const result = await sql`
    INSERT INTO users (email, name, trial_ends_at)
    VALUES (${email}, ${name}, ${trialEnds.toISOString()})
    RETURNING *
  `;
  return result.rows[0];
}

export async function updateUserStripeAccount(userId: number, stripeAccountId: string, accessToken: string, refreshToken: string) {
  const result = await sql`
    UPDATE users
    SET stripe_account_id = ${stripeAccountId},
        stripe_access_token = ${accessToken},
        stripe_refresh_token = ${refreshToken},
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ${userId}
    RETURNING *
  `;
  return result.rows[0];
}

export async function getUnpaidInvoices(userId: number) {
  const result = await sql`
    SELECT * FROM invoices
    WHERE user_id = ${userId}
    AND status IN ('open', 'past_due')
    ORDER BY due_date ASC
  `;
  return result.rows;
}

export async function upsertInvoice(userId: number, invoice: {
  stripe_invoice_id: string;
  customer_email: string;
  customer_name: string;
  amount_due: number;
  currency: string;
  status: string;
  due_date: Date;
}) {
  const result = await sql`
    INSERT INTO invoices (user_id, stripe_invoice_id, customer_email, customer_name, amount_due, currency, status, due_date)
    VALUES (${userId}, ${invoice.stripe_invoice_id}, ${invoice.customer_email}, ${invoice.customer_name}, ${invoice.amount_due}, ${invoice.currency}, ${invoice.status}, ${invoice.due_date.toISOString()})
    ON CONFLICT (stripe_invoice_id)
    DO UPDATE SET
      status = EXCLUDED.status,
      amount_due = EXCLUDED.amount_due,
      updated_at = CURRENT_TIMESTAMP
    RETURNING *
  `;
  return result.rows[0];
}

export async function getReminderSchedule(userId: number) {
  const result = await sql`SELECT * FROM reminder_schedules WHERE user_id = ${userId}`;
  if (result.rows.length === 0) {
    // Create default schedule
    const newResult = await sql`
      INSERT INTO reminder_schedules (user_id)
      VALUES (${userId})
      RETURNING *
    `;
    return newResult.rows[0];
  }
  return result.rows[0];
}

export async function updateReminderSchedule(userId: number, schedule: {
  day_7_enabled?: boolean;
  day_14_enabled?: boolean;
  day_21_enabled?: boolean;
  day_30_enabled?: boolean;
  day_7_tone?: string;
  day_14_tone?: string;
  day_21_tone?: string;
  day_30_tone?: string;
}) {
  const result = await sql`
    UPDATE reminder_schedules
    SET
      day_7_enabled = COALESCE(${schedule.day_7_enabled}, day_7_enabled),
      day_14_enabled = COALESCE(${schedule.day_14_enabled}, day_14_enabled),
      day_21_enabled = COALESCE(${schedule.day_21_enabled}, day_21_enabled),
      day_30_enabled = COALESCE(${schedule.day_30_enabled}, day_30_enabled),
      day_7_tone = COALESCE(${schedule.day_7_tone}, day_7_tone),
      day_14_tone = COALESCE(${schedule.day_14_tone}, day_14_tone),
      day_21_tone = COALESCE(${schedule.day_21_tone}, day_21_tone),
      day_30_tone = COALESCE(${schedule.day_30_tone}, day_30_tone),
      updated_at = CURRENT_TIMESTAMP
    WHERE user_id = ${userId}
    RETURNING *
  `;
  return result.rows[0];
}
