-- CreateTable
CREATE TABLE "post_views" (
    "slug" TEXT NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "post_views_pkey" PRIMARY KEY ("slug")
);

-- CreateTable
CREATE TABLE "post_view_sessions" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "post_view_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "post_view_sessions_slug_idx" ON "post_view_sessions"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "post_view_sessions_sessionId_slug_key" ON "post_view_sessions"("sessionId", "slug");
