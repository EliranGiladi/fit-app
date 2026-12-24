-- CreateTable
CREATE TABLE "weight_logs" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,
    "weight_unit" VARCHAR(4) NOT NULL,
    "logged_on" DATE NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "weight_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ix_weight_logs_user_day" ON "weight_logs"("user_id", "logged_on");

-- CreateIndex
CREATE UNIQUE INDEX "ux_weight_logs_user_day" ON "weight_logs"("user_id", "logged_on");

-- AddForeignKey
ALTER TABLE "weight_logs" ADD CONSTRAINT "weight_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
