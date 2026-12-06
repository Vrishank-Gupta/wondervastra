CREATE TABLE `stories` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`city` text,
	`phone` text,
	`rating` integer NOT NULL,
	`title` text,
	`body` text NOT NULL,
	`product` text,
	`product_id` text,
	`photo` text,
	`bought_at` text DEFAULT 'shop' NOT NULL,
	`source` text DEFAULT 'form' NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `stories_home` ON `stories` (`status`,`featured`,`sort`);