/*
  Warnings:

  - You are about to drop the column `accessTokenEncrypted` on the `MicrosoftTenantConnection` table. All the data in the column will be lost.
  - You are about to drop the column `adminEmail` on the `MicrosoftTenantConnection` table. All the data in the column will be lost.
  - You are about to drop the column `clientId` on the `MicrosoftTenantConnection` table. All the data in the column will be lost.
  - You are about to drop the column `clientSecretEncrypted` on the `MicrosoftTenantConnection` table. All the data in the column will be lost.
  - You are about to drop the column `connectionType` on the `MicrosoftTenantConnection` table. All the data in the column will be lost.
  - You are about to drop the column `refreshTokenEncrypted` on the `MicrosoftTenantConnection` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "MicrosoftTenantConnectionStatus" AS ENUM ('PENDING', 'CONNECTED', 'FAILED', 'DISCONNECTED');

-- DropForeignKey
ALTER TABLE "MicrosoftTenantConnection" DROP CONSTRAINT "MicrosoftTenantConnection_workspaceId_fkey";

-- AlterTable
ALTER TABLE "MicrosoftTenantConnection" DROP COLUMN "accessTokenEncrypted",
DROP COLUMN "adminEmail",
DROP COLUMN "clientId",
DROP COLUMN "clientSecretEncrypted",
DROP COLUMN "connectionType",
DROP COLUMN "refreshTokenEncrypted",
ADD COLUMN     "accessToken" TEXT,
ADD COLUMN     "connectedAt" TIMESTAMP(3),
ADD COLUMN     "refreshToken" TEXT,
ADD COLUMN     "status" "MicrosoftTenantConnectionStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "tenantName" TEXT,
ALTER COLUMN "tenantId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "MicrosoftTenantConnection_workspaceId_idx" ON "MicrosoftTenantConnection"("workspaceId");

-- AddForeignKey
ALTER TABLE "MicrosoftTenantConnection" ADD CONSTRAINT "MicrosoftTenantConnection_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "Workspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;
