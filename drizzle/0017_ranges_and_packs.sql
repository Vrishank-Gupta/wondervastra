ALTER TABLE `categories` ADD `audience` text;--> statement-breakpoint
ALTER TABLE `categories` ADD `sizes` text DEFAULT '[]' NOT NULL;--> statement-breakpoint
ALTER TABLE `products` ADD `packs` text DEFAULT '[]' NOT NULL;