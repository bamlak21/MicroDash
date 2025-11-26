ALTER TABLE "widgets" DROP CONSTRAINT "widgets_dashboard_id_dashboards_id_fk";
--> statement-breakpoint
ALTER TABLE "widgets" ADD CONSTRAINT "widgets_dashboard_id_dashboards_id_fk" FOREIGN KEY ("dashboard_id") REFERENCES "public"."dashboards"("id") ON DELETE no action ON UPDATE no action;