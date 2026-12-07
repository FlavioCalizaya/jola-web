-- CreateTable
CREATE TABLE `PreInscription` (
    `id` VARCHAR(191) NOT NULL,
    `studentName` VARCHAR(160) NOT NULL,
    `birthDate` DATE NOT NULL,
    `studentIdNumber` VARCHAR(40) NOT NULL,
    `currentGrade` VARCHAR(80) NOT NULL,
    `previousSchool` VARCHAR(200) NOT NULL,
    `changeReason` TEXT NOT NULL,
    `heardAbout` VARCHAR(200) NULL,
    `guardianName` VARCHAR(160) NOT NULL,
    `phone` VARCHAR(40) NOT NULL,
    `status` ENUM('NEW', 'REVIEWING', 'CONTACTED', 'ADMITTED', 'WAITLISTED', 'REJECTED', 'CANCELLED') NOT NULL DEFAULT 'NEW',
    `notes` TEXT NULL,
    `source` VARCHAR(80) NULL,
    `ipHash` VARCHAR(64) NULL,
    `userAgent` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `PreInscription_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `PreInscription_phone_createdAt_idx`(`phone`, `createdAt`),
    INDEX `PreInscription_ipHash_createdAt_idx`(`ipHash`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
