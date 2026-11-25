ALTER TABLE `categories` ADD `coming_soon` integer DEFAULT false NOT NULL;--> statement-breakpoint
-- Owner's request, 24 Nov 2026: show Women's Thermals as "Coming soon" (no listings yet), offer cash on
-- delivery, and ship within one working day ("ships within 24 hours"). All three stay editable in admin.
INSERT INTO `categories` (`id`, `name`, `slug`, `tagline`, `accent`, `sort_order`, `active`, `coming_soon`, `created_at`, `updated_at`)
SELECT 'cat-womens-thermals', 'Women''s Thermals', 'womens-thermals', 'Slim, warm layers under anything', '#E8DFCF', 30, 1, 1, (CAST(strftime('%s', 'now') AS INTEGER) * 1000), (CAST(strftime('%s', 'now') AS INTEGER) * 1000)
WHERE NOT EXISTS (SELECT 1 FROM `categories` WHERE `slug` = 'womens-thermals');--> statement-breakpoint
UPDATE `categories` SET `active` = 1, `coming_soon` = 1, `updated_at` = (CAST(strftime('%s', 'now') AS INTEGER) * 1000) WHERE `slug` = 'womens-thermals';--> statement-breakpoint
INSERT OR REPLACE INTO `settings` (`key`, `value`, `updated_at`) VALUES ('codEnabled', 'true', (CAST(strftime('%s', 'now') AS INTEGER) * 1000));--> statement-breakpoint
INSERT OR REPLACE INTO `settings` (`key`, `value`, `updated_at`) VALUES ('dispatchDays', '1', (CAST(strftime('%s', 'now') AS INTEGER) * 1000));
