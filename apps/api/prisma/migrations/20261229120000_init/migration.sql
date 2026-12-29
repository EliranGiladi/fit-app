-- Fit-app tables live in the `public` schema of the shared Supabase database
-- with a dedicated `fit_` prefix so they never collide with other apps' tables
-- (e.g. brides' `users` / `refresh_tokens`).

-- CreateTable
CREATE TABLE "fit_users" (
    "id" SERIAL NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "user_role" VARCHAR(20) NOT NULL DEFAULT 'user',

    CONSTRAINT "fit_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fit_refresh_tokens" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "token_hash" VARCHAR(64) NOT NULL,
    "expires_at" TIMESTAMPTZ NOT NULL,
    "revoked_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fit_refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fit_profiles" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL DEFAULT 70,
    "weight_unit" VARCHAR(4) NOT NULL DEFAULT 'kg',
    "goal" VARCHAR(10) NOT NULL DEFAULT 'maintain',
    "target_weight" DOUBLE PRECISION NOT NULL DEFAULT 70,
    "target_weight_unit" VARCHAR(4) NOT NULL DEFAULT 'kg',
    "weekly_change" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "weekly_change_unit" VARCHAR(4) NOT NULL DEFAULT 'kg',

    CONSTRAINT "fit_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fit_food_logs" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "calories" INTEGER NOT NULL,
    "logged_on" DATE NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fit_food_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fit_workouts" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "workout_type" VARCHAR(20) NOT NULL,
    "duration_minutes" INTEGER NOT NULL,
    "calories_burned" INTEGER NOT NULL,
    "performed_on" DATE NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fit_workouts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fit_weight_logs" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,
    "weight_unit" VARCHAR(4) NOT NULL,
    "logged_on" DATE NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fit_weight_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ux_fit_users_email" ON "fit_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ux_fit_refresh_tokens_token_hash" ON "fit_refresh_tokens"("token_hash");

-- CreateIndex
CREATE UNIQUE INDEX "ux_fit_profiles_user_id" ON "fit_profiles"("user_id");

-- CreateIndex
CREATE INDEX "ix_fit_food_logs_user_day" ON "fit_food_logs"("user_id", "logged_on");

-- CreateIndex
CREATE INDEX "ix_fit_workouts_user_day" ON "fit_workouts"("user_id", "performed_on");

-- CreateIndex
CREATE INDEX "ix_fit_weight_logs_user_day" ON "fit_weight_logs"("user_id", "logged_on");

-- CreateIndex
CREATE UNIQUE INDEX "ux_fit_weight_logs_user_day" ON "fit_weight_logs"("user_id", "logged_on");

-- AddForeignKey
ALTER TABLE "fit_refresh_tokens" ADD CONSTRAINT "fit_refresh_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "fit_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fit_profiles" ADD CONSTRAINT "fit_profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "fit_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fit_food_logs" ADD CONSTRAINT "fit_food_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "fit_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fit_workouts" ADD CONSTRAINT "fit_workouts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "fit_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fit_weight_logs" ADD CONSTRAINT "fit_weight_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "fit_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Enable RLS on every app table without creating policies.
-- On Supabase the `public` schema is exposed through the Data (REST/PostgREST)
-- API with anon keys; with RLS on and no policies those roles can read/write
-- nothing (deny by default). The API connects as the tables' owner
-- (`brides_app` in the shared Supabase database), which bypasses RLS.
ALTER TABLE "fit_users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "fit_refresh_tokens" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "fit_profiles" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "fit_food_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "fit_workouts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "fit_weight_logs" ENABLE ROW LEVEL SECURITY;
