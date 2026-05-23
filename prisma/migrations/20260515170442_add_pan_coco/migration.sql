-- CreateTable
CREATE TABLE "Pan_coco" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pan_coco_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Pan_coco_description_key" ON "Pan_coco"("description");
