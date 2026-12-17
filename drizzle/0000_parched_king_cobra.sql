CREATE TABLE `inventory` (
	`sku` text PRIMARY KEY NOT NULL,
	`available` integer NOT NULL,
	CONSTRAINT "nonnegative" CHECK("inventory"."available" >= 0)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`details` text NOT NULL,
	`created` integer NOT NULL,
	`status` text NOT NULL,
	`tracking` text
);
