-- CreateTable
CREATE TABLE "FavoriteIngredient" (
    "userId" INTEGER NOT NULL,
    "ingredientId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FavoriteIngredient_pkey" PRIMARY KEY ("userId","ingredientId")
);

-- AddForeignKey
ALTER TABLE "FavoriteIngredient" ADD CONSTRAINT "FavoriteIngredient_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteIngredient" ADD CONSTRAINT "FavoriteIngredient_ingredientId_fkey" FOREIGN KEY ("ingredientId") REFERENCES "Ingredient"("id") ON DELETE CASCADE ON UPDATE CASCADE;
