-- CreateTable
CREATE TABLE "Approvisionnement" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "reference" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "fournisseur" TEXT NOT NULL,
    "montantTotal" REAL NOT NULL,
    "statut" TEXT NOT NULL,
    "articles" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
